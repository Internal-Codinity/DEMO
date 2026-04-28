import mongoose, { Schema, type Document } from "mongoose"

export interface IPayment extends Document {
  user: mongoose.Types.ObjectId
  type: "course_purchase" | "subscription" | "donation" | "teaching_fee" | "refund"
  amount: number
  currency: string
  status: "pending" | "completed" | "failed" | "refunded" | "cancelled"
  paymentMethod: "credit_card" | "paypal" | "stripe" | "bank_transfer"
  transactionId: string
  externalTransactionId?: string
  description: string
  metadata: {
    courseId?: mongoose.Types.ObjectId
    subscriptionId?: mongoose.Types.ObjectId
    teachingRequestId?: mongoose.Types.ObjectId
    originalPaymentId?: mongoose.Types.ObjectId
  }
  invoice: {
    invoiceNumber: string
    issuedAt: Date
    dueAt?: Date
    paidAt?: Date
    items: Array<{
      description: string
      quantity: number
      unitPrice: number
      totalPrice: number
    }>
    subtotal: number
    tax: number
    total: number
  }
  refund?: {
    amount: number
    reason: string
    processedAt: Date
    refundTransactionId: string
  }
  createdAt: Date
  updatedAt: Date
}

const PaymentSchema = new Schema<IPayment>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: ["course_purchase", "subscription", "donation", "teaching_fee", "refund"],
      required: true,
    },
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "USD" },
    status: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded", "cancelled"],
      default: "pending",
    },
    paymentMethod: {
      type: String,
      enum: ["credit_card", "paypal", "stripe", "bank_transfer"],
      required: true,
    },
    transactionId: { type: String, required: true, unique: true },
    externalTransactionId: { type: String },
    description: { type: String, required: true },
    metadata: {
      courseId: { type: Schema.Types.ObjectId, ref: "Course" },
      subscriptionId: { type: Schema.Types.ObjectId },
      teachingRequestId: { type: Schema.Types.ObjectId, ref: "TeachingRequest" },
      originalPaymentId: { type: Schema.Types.ObjectId, ref: "Payment" },
    },
    invoice: {
      invoiceNumber: { type: String, required: true, unique: true },
      issuedAt: { type: Date, required: true },
      dueAt: { type: Date },
      paidAt: { type: Date },
      items: [
        {
          description: { type: String, required: true },
          quantity: { type: Number, required: true, min: 1 },
          unitPrice: { type: Number, required: true, min: 0 },
          totalPrice: { type: Number, required: true, min: 0 },
        },
      ],
      subtotal: { type: Number, required: true, min: 0 },
      tax: { type: Number, default: 0, min: 0 },
      total: { type: Number, required: true, min: 0 },
    },
    refund: {
      amount: { type: Number, min: 0 },
      reason: { type: String },
      processedAt: { type: Date },
      refundTransactionId: { type: String },
    },
  },
  { timestamps: true },
)

PaymentSchema.index({ user: 1, status: 1 })
PaymentSchema.index({ transactionId: 1 })
PaymentSchema.index({ "invoice.invoiceNumber": 1 })
PaymentSchema.index({ type: 1, createdAt: -1 })

export const Payment = mongoose.model<IPayment>("Payment", PaymentSchema)
