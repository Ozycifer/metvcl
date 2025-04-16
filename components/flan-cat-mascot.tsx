"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "next-themes"

export function FlanCatMascot() {
  const [isBlinking, setIsBlinking] = useState(false)
  const [isWiggling, setIsWiggling] = useState(false)
  const [isTailWagging, setIsTailWagging] = useState(false)
  const [showSpeech, setShowSpeech] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  useEffect(() => {
    setIsMounted(true)

    // Set up blinking interval
    const blinkInterval = setInterval(() => {
      setIsBlinking(true)
      setTimeout(() => setIsBlinking(false), 300)
    }, 4000)

    // Set up wiggling interval
    const wiggleInterval = setInterval(() => {
      setIsWiggling(true)
      setTimeout(() => setIsWiggling(false), 1500)
    }, 7000)

    // Set up tail wagging interval
    const wagInterval = setInterval(() => {
      setIsTailWagging(true)
      setTimeout(() => setIsTailWagging(false), 2000)
    }, 10000)

    // Set up speech bubble interval
    const speechInterval = setInterval(() => {
      setShowSpeech(true)
      setTimeout(() => setShowSpeech(false), 3000)
    }, 15000)

    return () => {
      clearInterval(blinkInterval)
      clearInterval(wiggleInterval)
      clearInterval(wagInterval)
      clearInterval(speechInterval)
    }
  }, [])

  if (!isMounted) return null

  return (
    <div className="fixed bottom-4 right-4 z-40 pointer-events-none select-none md:bottom-8 md:right-8">
      <motion.div
        className="relative w-28 h-28 md:w-36 md:h-36"
        animate={isWiggling ? { rotate: [-3, 3, -2, 2, 0] } : {}}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        {/* SVG Flan Cat */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full"
          style={{ filter: "drop-shadow(0px 3px 5px rgba(0,0,0,0.15))" }}
        >
          {/* Caramel dripping from top */}
          <path
            d="M60,80 Q80,65 100,60 Q120,65 140,80 L150,90 Q130,75 100,70 Q70,75 50,90 Z"
            fill={isDark ? "#A0522D" : "#C68E17"}
            opacity="0.8"
          />
          <path
            d="M55,85 Q60,75 65,80 Q70,85 75,80 Q80,75 85,80 Q90,85 95,80 Q100,75 105,80 Q110,85 115,80 Q120,75 125,80 Q130,85 135,80 Q140,75 145,80 L145,90 L55,90 Z"
            fill={isDark ? "#8B4513" : "#A0522D"}
            opacity="0.7"
          />

          {/* Main flan body - round and pudding-like */}
          <ellipse
            cx="100"
            cy="120"
            rx="50"
            ry="40"
            fill={isDark ? "#FFD700" : "#FFDC73"}
            stroke={isDark ? "#E6C300" : "#E6B800"}
            strokeWidth="2"
          />

          {/* Flan face - slightly flatter on top */}
          <ellipse
            cx="100"
            cy="90"
            rx="40"
            ry="30"
            fill={isDark ? "#FFE55C" : "#FFF0AC"}
            stroke={isDark ? "#E6C300" : "#E6B800"}
            strokeWidth="2"
          />

          {/* Left Ear */}
          <motion.path
            d="M70,65 Q75,45 85,55 Q95,65 85,70 Z"
            fill={isDark ? "#FFE55C" : "#FFF0AC"}
            stroke={isDark ? "#E6C300" : "#E6B800"}
            strokeWidth="2"
            animate={isWiggling ? { rotate: [-5, 5, 0], x: [-2, 2, 0], y: [-1, 1, 0] } : {}}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{ transformOrigin: "80px 70px" }}
          />

          {/* Right Ear */}
          <motion.path
            d="M130,65 Q125,45 115,55 Q105,65 115,70 Z"
            fill={isDark ? "#FFE55C" : "#FFF0AC"}
            stroke={isDark ? "#E6C300" : "#E6B800"}
            strokeWidth="2"
            animate={isWiggling ? { rotate: [5, -5, 0], x: [2, -2, 0], y: [-1, 1, 0] } : {}}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{ transformOrigin: "120px 70px" }}
          />

          {/* Inner Ear Details */}
          <path d="M75,60 Q80,50 85,60 Z" fill={isDark ? "#FFB6C1" : "#FFCCD5"} stroke="none" />
          <path d="M125,60 Q120,50 115,60 Z" fill={isDark ? "#FFB6C1" : "#FFCCD5"} stroke="none" />

          {/* Caramel drips on face */}
          <path
            d="M85,65 Q90,75 95,70 L95,75"
            fill="none"
            stroke={isDark ? "#A0522D" : "#C68E17"}
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M115,65 Q110,75 105,70 L105,75"
            fill="none"
            stroke={isDark ? "#A0522D" : "#C68E17"}
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Tail - curvy and flan-colored */}
          <motion.path
            d="M150,120 Q170,110 175,90 Q180,70 165,65 Q150,60 145,80 Q140,100 145,110 Z"
            fill={isDark ? "#FFD700" : "#FFDC73"}
            stroke={isDark ? "#E6C300" : "#E6B800"}
            strokeWidth="2"
            animate={
              isTailWagging
                ? {
                    d: [
                      "M150,120 Q170,110 175,90 Q180,70 165,65 Q150,60 145,80 Q140,100 145,110 Z",
                      "M150,120 Q180,100 185,80 Q190,60 175,55 Q160,50 155,70 Q150,90 145,110 Z",
                      "M150,120 Q170,110 175,90 Q180,70 165,65 Q150,60 145,80 Q140,100 145,110 Z",
                    ],
                  }
                : {}
            }
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Caramel drip on tail */}
          <motion.path
            d="M165,70 Q160,80 165,90"
            fill="none"
            stroke={isDark ? "#A0522D" : "#C68E17"}
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
            animate={
              isTailWagging
                ? {
                    d: ["M165,70 Q160,80 165,90", "M175,60 Q170,70 175,80", "M165,70 Q160,80 165,90"],
                  }
                : {}
            }
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Face */}
          <g>
            {/* Left Eye */}
            <AnimatePresence>
              {!isBlinking ? (
                <>
                  {/* Open Eye */}
                  <ellipse cx="85" cy="90" rx="8" ry="10" fill="white" stroke="#333" strokeWidth="1" />
                  <circle cx="85" cy="90" r="5" fill="#333" />
                  {/* Eye Sparkles */}
                  <circle cx="87" cy="87" r="2" fill="white" />
                  <circle cx="83" cy="92" r="1" fill="white" />
                </>
              ) : (
                <>
                  {/* Closed Eye */}
                  <path d="M77,90 Q85,85 93,90" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
                </>
              )}
            </AnimatePresence>

            {/* Right Eye */}
            <AnimatePresence>
              {!isBlinking ? (
                <>
                  {/* Open Eye */}
                  <ellipse cx="115" cy="90" rx="8" ry="10" fill="white" stroke="#333" strokeWidth="1" />
                  <circle cx="115" cy="90" r="5" fill="#333" />
                  {/* Eye Sparkles */}
                  <circle cx="117" cy="87" r="2" fill="white" />
                  <circle cx="113" cy="92" r="1" fill="white" />
                </>
              ) : (
                <>
                  {/* Closed Eye */}
                  <path d="M107,90 Q115,85 123,90" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
                </>
              )}
            </AnimatePresence>

            {/* Nose */}
            <path d="M100,100 L95,105 H105 Z" fill={isDark ? "#FFB6C1" : "#FFCCD5"} stroke="#333" strokeWidth="1" />

            {/* Mouth - happy expression */}
            <path d="M90,110 Q100,120 110,110" fill="none" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />

            {/* Whiskers */}
            <line x1="65" y1="100" x2="85" y2="105" stroke="#555" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
            <line x1="65" y1="105" x2="85" y2="107" stroke="#555" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
            <line
              x1="135"
              y1="100"
              x2="115"
              y2="105"
              stroke="#555"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.6"
            />
            <line
              x1="135"
              y1="105"
              x2="115"
              y2="107"
              stroke="#555"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.6"
            />

            {/* Blush */}
            <ellipse cx="80" cy="105" rx="7" ry="4" fill={isDark ? "#FFB6C1" : "#FFCCD5"} opacity="0.7" />
            <ellipse cx="120" cy="105" rx="7" ry="4" fill={isDark ? "#FFB6C1" : "#FFCCD5"} opacity="0.7" />
          </g>

          {/* Caramel puddle at bottom */}
          <ellipse cx="100" cy="160" rx="40" ry="10" fill={isDark ? "#A0522D" : "#C68E17"} opacity="0.3" />
        </svg>

        {/* Speech bubble that appears occasionally */}
        <AnimatePresence>
          {showSpeech && (
            <motion.div
              className={`absolute -top-12 -left-20 p-2 rounded-lg ${
                isDark ? "bg-slate-800 text-amber-200" : "bg-white text-amber-900"
              } text-xs shadow-md`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative">
                <span>Mèo bánh flan! ✨</span>
                <div
                  className={`absolute -bottom-4 right-0 w-4 h-4 ${
                    isDark ? "bg-slate-800" : "bg-white"
                  } transform rotate-45`}
                ></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
