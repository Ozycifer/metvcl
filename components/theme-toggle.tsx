"use client"

import { useTheme } from "next-themes"
import { useState, useEffect } from "react"
import { Sun, Moon } from "lucide-react"
import { motion } from "framer-motion"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-slate-800 flex items-center justify-center">
        <div className="h-5 w-5 bg-amber-400 rounded-full"></div>
      </div>
    )
  }

  const isLight = resolvedTheme === "light"

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setTheme(isLight ? "dark" : "light")}
      className={`relative w-12 h-12 rounded-full p-2 overflow-hidden ${
        isLight ? "bg-amber-100" : "bg-slate-800"
      } transition-colors duration-500 shadow-md`}
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
    >
      {/* Sunset/Night scene */}
      <div className="absolute inset-0 w-full h-full">
        {isLight ? (
          // Sunset scene
          <div className="absolute inset-0 bg-gradient-to-b from-amber-300 via-rose-300 to-amber-100">
            <div className="absolute top-2 left-2 w-4 h-4 bg-amber-500 rounded-full opacity-90"></div>
            <div className="absolute top-1 right-1 w-1 h-1 bg-white rounded-full opacity-70"></div>
            <div className="absolute top-3 right-3 w-1 h-1 bg-white rounded-full opacity-60"></div>
          </div>
        ) : (
          // Night scene
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-900 to-slate-900">
            <motion.div
              className="absolute top-1 left-2 w-1 h-1 bg-white rounded-full opacity-90"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            ></motion.div>
            <motion.div
              className="absolute top-3 left-5 w-1 h-1 bg-white rounded-full opacity-80"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
            ></motion.div>
            <motion.div
              className="absolute top-5 left-3 w-1 h-1 bg-white rounded-full opacity-70"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
            ></motion.div>
            <motion.div
              className="absolute top-2 right-2 w-1 h-1 bg-white rounded-full opacity-90"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3.5, repeat: Number.POSITIVE_INFINITY, delay: 1.5 }}
            ></motion.div>
          </div>
        )}
      </div>

      {/* School building silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-3 bg-gray-900 z-10"></div>
      <div className="absolute bottom-3 left-1 w-2 h-3 bg-gray-900 z-10"></div>
      <div className="absolute bottom-3 left-4 w-3 h-4 bg-gray-900 z-10"></div>
      <div className="absolute bottom-3 right-1 w-2 h-2 bg-gray-900 z-10"></div>

      {/* Sun/Moon */}
      <motion.div
        initial={false}
        animate={{
          y: isLight ? 0 : -20,
          x: isLight ? 0 : 5,
          scale: isLight ? 1 : 0.8,
          opacity: 1,
        }}
        transition={{ duration: 0.5 }}
        className="relative z-20"
      >
        {isLight ? (
          <Sun className="h-5 w-5 text-amber-500 drop-shadow-md" />
        ) : (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            <Moon className="h-5 w-5 text-amber-200 drop-shadow-md" />
          </motion.div>
        )}
      </motion.div>
    </motion.button>
  )
}
