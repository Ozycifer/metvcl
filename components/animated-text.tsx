"use client"

import { motion } from "framer-motion"

interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
  duration?: number
  type?: "word" | "letter"
}

export function AnimatedText({ text, className = "", delay = 0, duration = 0.05, type = "word" }: AnimatedTextProps) {
  // Split text into words or letters
  const items = type === "word" ? text.split(" ").map((word) => `${word} `) : text.split("")

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: duration, delayChildren: delay * i },
    }),
  }

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  }

  return (
    <motion.div className={`overflow-hidden ${className}`} variants={container} initial="hidden" animate="visible">
      {items.map((item, index) => (
        <motion.span key={index} variants={child} className="inline-block">
          {item}
        </motion.span>
      ))}
    </motion.div>
  )
}
