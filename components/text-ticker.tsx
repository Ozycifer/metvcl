"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"

const messages = [
  "Welcome back, senpai! ✨",
  "New projects added! 📚",
  "Let's connect! 🌸",
  "Thanks for visiting! 🍡",
  "Have a wonderful day! ☀️",
]

export function TextTicker() {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [isMounted, setIsMounted] = useState(false)
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  useEffect(() => {
    setIsMounted(true)

    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % messages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  if (!isMounted) return null

  return (
    <div
      className={`w-full py-2 ${isDark ? "bg-slate-800/80" : "bg-amber-100/80"} backdrop-blur-sm overflow-hidden border-y ${isDark ? "border-amber-900/30" : "border-amber-200"}`}
    >
      <div className="container mx-auto px-4 relative">
        {/* Cork board pins or chalk holder */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-2 h-2 rounded-full bg-amber-500 shadow-md"></div>
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-2 h-2 rounded-full bg-amber-500 shadow-md"></div>

        {/* Text content */}
        <div className="overflow-hidden whitespace-nowrap mx-6">
          <motion.div
            key={currentMessageIndex}
            initial={{ x: "100%" }}
            animate={{ x: "-100%" }}
            transition={{
              duration: 10,
              ease: "linear",
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
            }}
            className={`inline-block ${isDark ? "text-amber-200" : "text-amber-900"} font-medium text-sm md:text-base`}
          >
            {messages.map((message, index) => (
              <span key={index} className="mx-8 inline-block">
                {message}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
