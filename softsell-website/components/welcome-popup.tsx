"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, Html } from "@react-three/drei"
import { X } from "lucide-react"

export default function WelcomePopup({ onClose }) {
  const [showMessage, setShowMessage] = useState(false)

  useEffect(() => {
    // Show message with a slight delay for better animation flow
    const timer = setTimeout(() => {
      setShowMessage(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative bg-white rounded-2xl overflow-hidden shadow-2xl w-[90%] max-w-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/80 p-2 rounded-full text-gray-800 hover:bg-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="h-64 md:h-auto bg-gradient-to-br from-purple-600 to-blue-500">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
              <pointLight position={[-10, -10, -10]} />

              <mesh>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color="#9333ea" />
              </mesh>

              <Environment preset="city" />
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2} />

              <AnimatePresence>
                {showMessage && (
                  <Html position={[0, 1.5, 0]} center>
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="bg-white px-4 py-2 rounded-xl shadow-lg"
                    >
                      <p className="text-gray-800 whitespace-nowrap">Hello! Welcome to SoftSell! 👋</p>
                    </motion.div>
                  </Html>
                )}
              </AnimatePresence>
            </Canvas>
          </div>

          <div className="p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
              Welcome to SoftSell!
            </h2>
            <p className="text-gray-600 mb-4">
              We're excited to help you unlock the value of your unused software licenses. Our platform makes it easy to
              convert your software investments into cash.
            </p>
            <p className="text-gray-600 mb-6">
              Explore our services or chat with our assistant if you have any questions!
            </p>
            <div className="flex gap-3">
              <button onClick={onClose} className="custom-button-primary">
                <span className="button-text">Get Started</span>
                <span className="button-shine"></span>
              </button>
              <button onClick={onClose} className="custom-button-outline">
                <span className="button-text">Learn More</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
