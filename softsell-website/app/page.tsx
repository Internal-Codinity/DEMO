"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle, DollarSign, MessageSquare, Shield, Star, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { cn } from "@/lib/utils"
import EnhancedHowItWorks from "@/components/enhanced-how-it-works"
import { HeroSkeleton, TestimonialSkeleton, FormSkeleton } from "@/components/skeleton-loader"
import ChatWidget from "@/components/chat-widget"
import WelcomePopup from "@/components/welcome-popup"

export default function Home() {
  const { toast } = useToast()
  const [scrollY, setScrollY] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    licenseType: "",
    message: "",
  })
  const [formErrors, setFormErrors] = useState({
    name: false,
    email: false,
    company: false,
    licenseType: false,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [showWelcomePopup, setShowWelcomePopup] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)

    // Simulate initial loading
    const loadingTimer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    // Show welcome popup after a delay
    const popupTimer = setTimeout(() => {
      setShowWelcomePopup(true)
    }, 3000)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearTimeout(loadingTimer)
      clearTimeout(popupTimer)
    }
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Clear error when user types
    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: false,
      }))
    }
  }

  const handleSelectChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      licenseType: value,
    }))

    // Clear error when user selects
    if (formErrors.licenseType) {
      setFormErrors((prev) => ({
        ...prev,
        licenseType: false,
      }))
    }
  }

  const validateForm = () => {
    const errors = {
      name: !formData.name,
      email: !formData.email || !/^\S+@\S+\.\S+$/.test(formData.email),
      company: !formData.company,
      licenseType: !formData.licenseType,
    }

    setFormErrors(errors)
    return !Object.values(errors).some(Boolean)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (validateForm()) {
      toast({
        title: "Form submitted successfully!",
        description: "We'll get back to you shortly.",
      })

      // Reset form
      setFormData({
        name: "",
        email: "",
        company: "",
        licenseType: "",
        message: "",
      })
    } else {
      toast({
        title: "Please check your form",
        description: "Some required fields are missing or invalid.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Welcome Popup */}
      {showWelcomePopup && <WelcomePopup onClose={() => setShowWelcomePopup(false)} />}

      {/* Chat Widget */}
      <ChatWidget />

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: scrollY > 50 ? 360 : 0 }}
              transition={{ duration: 0.5 }}
              className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-500 rounded-md flex items-center justify-center"
            >
              <DollarSign className="text-white h-5 w-5" />
            </motion.div>
            <span className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
              SoftSell
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-gray-600 hover:text-purple-600 transition-colors">
              How It Works
            </a>
            <a href="#why-choose-us" className="text-gray-600 hover:text-purple-600 transition-colors">
              Why Choose Us
            </a>
            <a href="#testimonials" className="text-gray-600 hover:text-purple-600 transition-colors">
              Testimonials
            </a>
            <a href="#contact" className="text-gray-600 hover:text-purple-600 transition-colors">
              Contact
            </a>
          </nav>
          <Button className="custom-button-primary">
            <span className="button-text">Get Started</span>
            <span className="button-shine"></span>
          </Button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-20 md:py-32">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern" />
          </div>
          <div className="container mx-auto px-4 relative">
            {isLoading ? (
              <HeroSkeleton />
            ) : (
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  <div className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-600 text-sm font-medium">
                    Maximize Your Software Investment
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                    Turn Unused Software Licenses Into{" "}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
                      Cash
                    </span>
                  </h1>
                  <p className="text-xl text-gray-600 max-w-lg">
                    SoftSell helps businesses recover value from unused or underutilized software licenses through our
                    secure, transparent marketplace.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button size="lg" className="custom-button-primary">
                      <span className="button-text">Sell My Licenses</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                      <span className="button-shine"></span>
                    </Button>
                    <Button size="lg" className="custom-button-outline">
                      <span className="button-text">Get a Valuation</span>
                    </Button>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                      <span>Secure Process</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                      <span>Fast Payments</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                      <span>Expert Support</span>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="relative"
                >
                  <div className="relative z-10 bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                    <div className="absolute -top-4 -right-4 bg-blue-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                      New
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <DollarSign className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Adobe Creative Cloud</h3>
                            <p className="text-sm text-gray-500">Enterprise License</p>
                          </div>
                        </div>
                        <span className="text-lg font-bold text-green-600">$4,200</span>
                      </div>
                      <div className="h-px bg-gray-100" />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                            <DollarSign className="h-5 w-5 text-purple-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Microsoft 365</h3>
                            <p className="text-sm text-gray-500">Business Premium (50 seats)</p>
                          </div>
                        </div>
                        <span className="text-lg font-bold text-green-600">$3,750</span>
                      </div>
                      <div className="h-px bg-gray-100" />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                            <DollarSign className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Autodesk AutoCAD</h3>
                            <p className="text-sm text-gray-500">3-Year License</p>
                          </div>
                        </div>
                        <span className="text-lg font-bold text-green-600">$2,800</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-gray-100">
                      <div className="flex justify-between text-sm text-gray-500 mb-1">
                        <span>Average recovery rate</span>
                        <span className="font-medium">65% of original cost</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-600 to-blue-500 rounded-full"
                          style={{ width: "65%" }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full bg-gradient-to-r from-purple-600 to-blue-500 rounded-2xl opacity-20 blur-xl" />
                </motion.div>
              </div>
            )}
          </div>

          {/* Floating elements for visual interest */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-purple-500 rounded-full opacity-10 animate-float" />
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500 rounded-full opacity-10 animate-float-delay" />
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-500 rounded-full opacity-10 animate-float-slow" />
        </section>

        {/* Enhanced How It Works with Video */}
        <EnhancedHowItWorks />

        {/* Why Choose Us */}
        <section id="why-choose-us" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose SoftSell</h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  We've helped thousands of businesses recover value from their software investments.
                </p>
              </motion.div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: <DollarSign className="h-8 w-8" />,
                  title: "Best Market Rates",
                  description: "We offer the most competitive prices in the industry, ensuring you get maximum value.",
                  color: "from-purple-600 to-purple-400",
                },
                {
                  icon: <Shield className="h-8 w-8" />,
                  title: "Secure & Compliant",
                  description: "Our process is fully compliant with licensing regulations and data protection laws.",
                  color: "from-blue-600 to-blue-400",
                },
                {
                  icon: <Zap className="h-8 w-8" />,
                  title: "Fast Process",
                  description: "From valuation to payment, our streamlined process takes just 2-3 business days.",
                  color: "from-green-600 to-green-400",
                },
                {
                  icon: <MessageSquare className="h-8 w-8" />,
                  title: "Expert Support",
                  description: "Our team of licensing experts is available to guide you through every step.",
                  color: "from-amber-600 to-amber-400",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="feature-card"
                >
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 text-white`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-16 p-6 bg-white rounded-xl border border-gray-100 shadow-sm"
            >
              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-bold mb-2">Trusted by Businesses</h3>
                  <p className="text-gray-600">
                    Join thousands of satisfied customers who have recovered value with SoftSell.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 md:col-span-2">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="h-12 bg-gray-100 rounded-md flex items-center justify-center text-gray-400 text-xs"
                    >
                      LOGO {i + 1}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Don't just take our word for it. Here's what our customers have to say about their experience with
                  SoftSell.
                </p>
              </motion.div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {isLoading ? (
                <>
                  <TestimonialSkeleton />
                  <TestimonialSkeleton />
                </>
              ) : (
                [
                  {
                    quote:
                      "SoftSell helped us recover over $50,000 from unused Adobe and Microsoft licenses. The process was incredibly smooth, and their team was professional throughout.",
                    name: "Sarah Johnson",
                    role: "CTO",
                    company: "TechNova Solutions",
                    rating: 5,
                    image: "/placeholder.svg?height=80&width=80",
                  },
                  {
                    quote:
                      "As a growing startup, we needed to optimize our software costs. SoftSell not only helped us sell our excess licenses but also connected us with affordable options for our new needs.",
                    name: "Michael Chen",
                    role: "Operations Director",
                    company: "Quantum Innovations",
                    rating: 5,
                    image: "/placeholder.svg?height=80&width=80",
                  },
                ].map((testimonial, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="testimonial-card"
                  >
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-700 mb-6 italic">"{testimonial.quote}"</p>
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-bold">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600">
                          {testimonial.role}, {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-16 text-center"
            >
              <div className="inline-block px-4 py-2 bg-gray-100 rounded-full text-gray-700 font-medium">
                <span className="text-purple-600 font-bold">500+</span> Satisfied Customers
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
                  <p className="text-xl text-gray-600">
                    Have questions about selling your software licenses? Fill out the form below and our team will get
                    back to you.
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm"
              >
                {isLoading ? (
                  <FormSkeleton />
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">
                          Full Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={cn(formErrors.name && "border-red-500", "custom-input")}
                          placeholder="John Doe"
                        />
                        {formErrors.name && <p className="text-red-500 text-sm">Please enter your name</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">
                          Email Address <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={cn(formErrors.email && "border-red-500", "custom-input")}
                          placeholder="john@example.com"
                        />
                        {formErrors.email && <p className="text-red-500 text-sm">Please enter a valid email address</p>}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="company">
                          Company Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className={cn(formErrors.company && "border-red-500", "custom-input")}
                          placeholder="Acme Inc."
                        />
                        {formErrors.company && <p className="text-red-500 text-sm">Please enter your company name</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="licenseType">
                          License Type <span className="text-red-500">*</span>
                        </Label>
                        <Select value={formData.licenseType} onValueChange={handleSelectChange}>
                          <SelectTrigger className={cn(formErrors.licenseType && "border-red-500", "custom-select")}>
                            <SelectValue placeholder="Select license type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="microsoft">Microsoft</SelectItem>
                            <SelectItem value="adobe">Adobe</SelectItem>
                            <SelectItem value="autodesk">Autodesk</SelectItem>
                            <SelectItem value="oracle">Oracle</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        {formErrors.licenseType && <p className="text-red-500 text-sm">Please select a license type</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us more about your software licenses and requirements..."
                        rows={5}
                        className="custom-textarea"
                      />
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <input type="checkbox" id="privacy" className="rounded text-purple-600 custom-checkbox" />
                      <label htmlFor="privacy">
                        I agree to the{" "}
                        <a href="#" className="text-purple-600 hover:underline">
                          Privacy Policy
                        </a>{" "}
                        and{" "}
                        <a href="#" className="text-purple-600 hover:underline">
                          Terms of Service
                        </a>
                      </label>
                    </div>

                    <Button type="submit" className="w-full custom-button-primary">
                      <span className="button-text">Submit Inquiry</span>
                      <span className="button-shine"></span>
                    </Button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-500 text-white">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold">Ready to Unlock the Value of Your Software Licenses?</h2>
              <p className="text-xl opacity-90">
                Join hundreds of businesses that have recovered millions in software investments.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="custom-button-secondary">
                  <span className="button-text">Get a Free Valuation</span>
                </Button>
                <Button size="lg" className="custom-button-white">
                  <span className="button-text">Speak to an Expert</span>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-500 rounded-md flex items-center justify-center">
                  <DollarSign className="text-white h-5 w-5" />
                </div>
                <span className="font-bold text-xl text-white">SoftSell</span>
              </div>
              <p className="text-gray-400 mb-4">The leading marketplace for software license resale.</p>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Twitter</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Press
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Resources</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    License Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Valuation Tool
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Support
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Compliance
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} SoftSell. All rights reserved.</p>
            <p className="mt-4 md:mt-0">Designed with ❤️ for software optimization</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
