"use client"

import { useEffect, useState } from "react"
import { motion, useAnimation } from "framer-motion"
import { useTheme } from "next-themes"

interface CherryBlossom {
  id: number
  x: number
  delay: number
  duration: number
  size: number
  rotation: number
}

export function CherryBlossoms() {
  const [blossoms, setBlossoms] = useState<CherryBlossom[]>([])
  const controls = useAnimation()
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  useEffect(() => {
    // Generate random cherry blossoms
    const newBlossoms = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100, // random horizontal position (%)
      delay: Math.random() * 5, // random delay (s)
      duration: 10 + Math.random() * 15, // random duration (s)
      size: 10 + Math.random() * 15, // random size (px)
      rotation: Math.random() * 360, // random initial rotation (deg)
    }))

    setBlossoms(newBlossoms)
    controls.start("animate")
  }, [controls])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {blossoms.map((blossom) => (
        <motion.div
          key={blossom.id}
          className="absolute"
          initial={{
            top: -50,
            left: `${blossom.x}%`,
            rotate: blossom.rotation,
          }}
          animate={{
            top: "100vh",
            rotate: blossom.rotation + 360,
            x: [0, 20, -20, 10, -10, 0],
          }}
          transition={{
            duration: blossom.duration,
            delay: blossom.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            x: {
              duration: blossom.duration / 3,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
              ease: "easeInOut",
            },
          }}
        >
          <div
            className={`${isDark ? "text-pink-300/40" : "text-pink-300/60"}`}
            style={{ fontSize: `${blossom.size}px` }}
          >
            🌸
          </div>
        </motion.div>
      ))}
    </div>
  )
}
