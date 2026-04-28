"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreditCard, Check, Star, Shield } from "lucide-react"

interface SubscriptionPlan {
  id: string
  name: string
  price: number
  interval: "month" | "year"
  features: string[]
  popular?: boolean
  description: string
}

interface PaymentMethod {
  id: string
  type: "card" | "paypal" | "bank"
  last4?: string
  brand?: string
  expiryMonth?: number
  expiryYear?: number
  isDefault: boolean
}

export default function PaymentSubscriptionSystem() {
  const [plans] = useState<SubscriptionPlan[]>([
    {
      id: "basic",
      name: "Basic",
      price: 9.99,
      interval: "month",
      description: "Perfect for individual learners",
      features: ["Access to basic courses", "Community forum access", "Email support", "Mobile app access"],
    },
    {
      id: "pro",
      name: "Pro",
      price: 19.99,
      interval: "month",
      description: "Best for serious developers",
      popular: true,
      features: [
        "Access to all courses",
        "Priority support",
        "Downloadable resources",
        "Live Q&A sessions",
        "Certificate of completion",
        "Advanced projects",
      ],
    },
    {
      id: "team",
      name: "Team",
      price: 49.99,
      interval: "month",
      description: "For teams and organizations",
      features: [
        "Everything in Pro",
        "Team management",
        "Analytics dashboard",
        "Custom branding",
        "API access",
        "Dedicated support",
      ],
    },
  ])

  const [paymentMethods] = useState<PaymentMethod[]>([
    {
      id: "1",
      type: "card",
      brand: "visa",
      last4: "4242",
      expiryMonth: 12,
      expiryYear: 2025,
      isDefault: true,
    },
    {
      id: "2",
      type: "paypal",
      isDefault: false,
    },
  ])

  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [billingInterval, setBillingInterval] = useState<"month" | "year">("month")
  const [showPaymentForm, setShowPaymentForm] = useState(false)
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    name: "",
    email: "",
    address: "",
    city: "",
    zipCode: "",
    country: "",
  })

  const getYearlyPrice = (monthlyPrice: number) => monthlyPrice * 10 // 2 months free

  const handleSubscribe = (planId: string) => {
    setSelectedPlan(planId)
    setShowPaymentForm(true)
  }

  const processPayment = () => {
    // Simulate payment processing
    console.log("Processing payment for plan:", selectedPlan)
    setShowPaymentForm(false)
    setSelectedPlan(null)
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="text-center">
            <CardTitle className="text-3xl mb-2">Choose Your Plan</CardTitle>
            <p className="text-gray-600">Unlock your learning potential with our flexible pricing</p>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="pricing" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="pricing">Pricing Plans</TabsTrigger>
              <TabsTrigger value="payment">Payment Methods</TabsTrigger>
              <TabsTrigger value="billing">Billing History</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="pricing" className="space-y-6">
              {/* Billing Toggle */}
              <div className="flex justify-center">
                <div className="bg-gray-100 p-1 rounded-lg">
                  <button
                    className={`px-4 py-2 rounded ${billingInterval === "month" ? "bg-white shadow" : ""}`}
                    onClick={() => setBillingInterval("month")}
                  >
                    Monthly
                  </button>
                  <button
                    className={`px-4 py-2 rounded ${billingInterval === "year" ? "bg-white shadow" : ""}`}
                    onClick={() => setBillingInterval("year")}
                  >
                    Yearly
                    <Badge className="ml-2 bg-green-100 text-green-800">Save 20%</Badge>
                  </button>
                </div>
              </div>

              {/* Pricing Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => (
                  <Card key={plan.id} className={`relative ${plan.popular ? "border-blue-500 border-2" : ""}`}>
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-blue-500 text-white px-3 py-1">
                          <Star className="h-3 w-3 mr-1" />
                          Most Popular
                        </Badge>
                      </div>
                    )}

                    <CardContent className="p-6">
                      <div className="text-center mb-6">
                        <h3 className="text-xl font-bold">{plan.name}</h3>
                        <p className="text-gray-600 text-sm mt-1">{plan.description}</p>
                        <div className="mt-4">
                          <span className="text-3xl font-bold">
                            ${billingInterval === "month" ? plan.price : getYearlyPrice(plan.price)}
                          </span>
                          <span className="text-gray-600">/{billingInterval === "month" ? "month" : "year"}</span>
                        </div>
                        {billingInterval === "year" && (
                          <div className="text-sm text-green-600 mt-1">
                            Save ${(plan.price * 2).toFixed(2)} per year
                          </div>
                        )}
                      </div>

                      <div className="space-y-3 mb-6">
                        {plan.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <Button
                        className="w-full"
                        variant={plan.popular ? "default" : "outline"}
                        onClick={() => handleSubscribe(plan.id)}
                      >
                        {plan.popular ? "Get Started" : "Choose Plan"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Features Comparison */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Feature Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-3">Feature</th>
                          <th className="text-center p-3">Basic</th>
                          <th className="text-center p-3">Pro</th>
                          <th className="text-center p-3">Team</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="p-3">Course Access</td>
                          <td className="text-center p-3">Basic</td>
                          <td className="text-center p-3">All</td>
                          <td className="text-center p-3">All</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-3">Support</td>
                          <td className="text-center p-3">Email</td>
                          <td className="text-center p-3">Priority</td>
                          <td className="text-center p-3">Dedicated</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-3">Team Members</td>
                          <td className="text-center p-3">1</td>
                          <td className="text-center p-3">1</td>
                          <td className="text-center p-3">Unlimited</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="payment" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Payment Methods</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {paymentMethods.map((method) => (
                      <div key={method.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <CreditCard className="h-5 w-5" />
                          <div>
                            {method.type === "card" && (
                              <div>
                                <div className="font-medium">
                                  {method.brand?.toUpperCase()} •••• {method.last4}
                                </div>
                                <div className="text-sm text-gray-600">
                                  Expires {method.expiryMonth}/{method.expiryYear}
                                </div>
                              </div>
                            )}
                            {method.type === "paypal" && <div className="font-medium">PayPal</div>}
                          </div>
                          {method.isDefault && <Badge variant="secondary">Default</Badge>}
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            Edit
                          </Button>
                          <Button size="sm" variant="outline">
                            Remove
                          </Button>
                        </div>
                      </div>
                    ))}

                    <Button variant="outline" className="w-full">
                      + Add Payment Method
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="billing" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Billing History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { date: "2024-01-15", amount: 19.99, plan: "Pro Monthly", status: "Paid" },
                      { date: "2023-12-15", amount: 19.99, plan: "Pro Monthly", status: "Paid" },
                      { date: "2023-11-15", amount: 19.99, plan: "Pro Monthly", status: "Paid" },
                    ].map((invoice, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded">
                        <div>
                          <div className="font-medium">{invoice.plan}</div>
                          <div className="text-sm text-gray-600">{invoice.date}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">${invoice.amount}</div>
                          <Badge className="bg-green-100 text-green-800">{invoice.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Subscription Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded">
                    <div>
                      <div className="font-medium">Current Plan: Pro Monthly</div>
                      <div className="text-sm text-gray-600">Next billing: January 15, 2024</div>
                    </div>
                    <Button variant="outline">Change Plan</Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded">
                    <div>
                      <div className="font-medium">Auto-renewal</div>
                      <div className="text-sm text-gray-600">Automatically renew subscription</div>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded">
                    <div>
                      <div className="font-medium">Billing notifications</div>
                      <div className="text-sm text-gray-600">Get notified before charges</div>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>

                  <Button variant="destructive" className="w-full">
                    Cancel Subscription
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Payment Form Modal */}
      {showPaymentForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle>Complete Your Purchase</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Card Number</label>
                <Input
                  value={paymentForm.cardNumber}
                  onChange={(e) => setPaymentForm({ ...paymentForm, cardNumber: e.target.value })}
                  placeholder="1234 5678 9012 3456"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Expiry Date</label>
                  <Input
                    value={paymentForm.expiryDate}
                    onChange={(e) => setPaymentForm({ ...paymentForm, expiryDate: e.target.value })}
                    placeholder="MM/YY"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">CVV</label>
                  <Input
                    value={paymentForm.cvv}
                    onChange={(e) => setPaymentForm({ ...paymentForm, cvv: e.target.value })}
                    placeholder="123"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Cardholder Name</label>
                <Input
                  value={paymentForm.name}
                  onChange={(e) => setPaymentForm({ ...paymentForm, name: e.target.value })}
                  placeholder="John Doe"
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={processPayment} className="flex-1">
                  <Shield className="h-4 w-4 mr-2" />
                  Pay Securely
                </Button>
                <Button variant="outline" onClick={() => setShowPaymentForm(false)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
