"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"

interface Sparkle {
  id: number
  size: number
  x: string
  y: string
  delay: number
}

export function Sparkles() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])
  const [isMounted, setIsMounted] = useState(false)
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  useEffect(() => {
    setIsMounted(true)

    // Generate random sparkles
    const newSparkles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      size: 2 + Math.random() * 4,
      x: `${Math.random() * 100}%`,
      y: `${Math.random() * 100}%`,
      delay: Math.random() * 3,
    }))

    setSparkles(newSparkles)
  }, [])

  if (!isMounted) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className={`absolute rounded-full ${isDark ? "bg-amber-200/40" : "bg-white/70"}`}
          style={{
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            left: sparkle.x,
            top: sparkle.y,
            boxShadow: isDark
              ? `0 0 ${sparkle.size * 2}px ${sparkle.size / 2}px rgba(251, 191, 36, 0.3)`
              : `0 0 ${sparkle.size * 2}px ${sparkle.size / 2}px rgba(255, 255, 255, 0.5)`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: sparkle.delay,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
          }}
        />
      ))}
    </div>
  )
}
