"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Upload, DollarSign, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import VideoPlayer from "@/components/video-player"
import { CardSkeleton } from "@/components/skeleton-loader"

export default function EnhancedHowItWorks() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our streamlined process makes it easy to convert your unused software licenses into cash.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
              Watch How SoftSell Works
            </h3>
            <p className="text-gray-600 mb-6">
              Our video explains the simple 3-step process to turn your unused software licenses into cash. See how
              businesses like yours have recovered thousands of dollars from their software investments.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-purple-600" />
                </div>
                <p className="text-gray-700">Secure, compliant license transfer process</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-purple-600" />
                </div>
                <p className="text-gray-700">Expert valuation to maximize your return</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-purple-600" />
                </div>
                <p className="text-gray-700">Fast payment within 48 hours of acceptance</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative rounded-xl overflow-hidden shadow-xl"
          >
            {isLoading ? (
              <div className="aspect-video">
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-xl">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
                </div>
              </div>
            ) : (
              <VideoPlayer videoUrl="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screen%20Recording%202025-05-07%20200151-PkUaAw6fbYCvJg82EfCW7401Fz1ei4.mp4" />
            )}

            {/* Video overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-transparent pointer-events-none"></div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {isLoading ? (
            <>
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
            </>
          ) : (
            [
              {
                icon: <Upload className="h-8 w-8 text-purple-600" />,
                title: "Upload License Details",
                description: "Provide information about your software licenses through our secure portal.",
                delay: 0,
              },
              {
                icon: <DollarSign className="h-8 w-8 text-blue-600" />,
                title: "Get Valuation",
                description:
                  "Our experts will assess the market value of your licenses and provide a competitive quote.",
                delay: 0.2,
              },
              {
                icon: <CheckCircle className="h-8 w-8 text-green-600" />,
                title: "Get Paid",
                description: "Accept our offer and receive payment through your preferred method within 48 hours.",
                delay: 0.4,
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: step.delay }}
                className="relative"
              >
                <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow h-full">
                  <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-6">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>

                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-gray-300" />
                  </div>
                )}
              </motion.div>
            ))
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <Button size="lg" className="custom-button-primary">
            <span className="button-text">Start The Process</span>
            <span className="button-shine"></span>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
