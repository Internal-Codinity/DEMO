import type { Request, Response } from "express"
import { Payment } from "../models/payment.model"

export class PaymentController {
  static async createPayment(req: Request, res: Response) {
    try {
      const paymentData = {
        ...req.body,
        user: req.user.userId,
        invoice: {
          invoiceNumber: `INV-${Date.now()}`,
          dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        },
      }

      const payment = new Payment(paymentData)
      await payment.save()

      res.status(201).json({
        message: "Payment created successfully",
        payment,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getUserPayments(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, status, type } = req.query

      const filter: any = { user: req.user.userId }

      if (status) filter.status = status
      if (type) filter.type = type

      const payments = await Payment.find(filter)
        .sort({ createdAt: -1 })
        .limit(Number(limit) * 1)
        .skip((Number(page) - 1) * Number(limit))

      const total = await Payment.countDocuments(filter)

      res.json({
        payments,
        totalPages: Math.ceil(total / Number(limit)),
        currentPage: Number(page),
        total,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getPaymentById(req: Request, res: Response) {
    try {
      const payment = await Payment.findById(req.params.id).populate("user", "name email")

      if (!payment) {
        return res.status(404).json({ message: "Payment not found" })
      }

      // Check if user owns this payment or is admin
      if (payment.user._id.toString() !== req.user.userId) {
        return res.status(403).json({ message: "Not authorized to view this payment" })
      }

      res.json({ payment })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async updatePaymentStatus(req: Request, res: Response) {
    try {
      const { status } = req.body
      const payment = await Payment.findById(req.params.id)

      if (!payment) {
        return res.status(404).json({ message: "Payment not found" })
      }

      payment.status = status

      if (status === "completed") {
        payment.invoice.paidAt = new Date()
      }

      await payment.save()

      res.json({
        message: "Payment status updated successfully",
        payment,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async processRefund(req: Request, res: Response) {
    try {
      const { amount, reason } = req.body
      const payment = await Payment.findById(req.params.id)

      if (!payment) {
        return res.status(404).json({ message: "Payment not found" })
      }

      if (payment.status !== "completed") {
        return res.status(400).json({ message: "Can only refund completed payments" })
      }

      payment.refund = {
        amount,
        reason,
        refundedAt: new Date(),
        refundId: `REF-${Date.now()}`,
      }

      payment.status = "refunded"
      await payment.save()

      res.json({
        message: "Refund processed successfully",
        payment,
      })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }

  static async getPaymentStats(req: Request, res: Response) {
    try {
      const stats = await Payment.aggregate([
        { $match: { user: req.user.userId } },
        {
          $group: {
            _id: null,
            totalPayments: { $sum: 1 },
            totalAmount: { $sum: "$amount" },
            completedPayments: {
              $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] },
            },
            pendingPayments: {
              $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] },
            },
            refundedAmount: {
              $sum: { $cond: [{ $eq: ["$status", "refunded"] }, "$refund.amount", 0] },
            },
          },
        },
      ])

      res.json({ stats: stats[0] || {} })
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message })
    }
  }
}
