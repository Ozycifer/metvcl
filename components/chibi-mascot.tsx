"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "next-themes"

export function ChibiMascot() {
  const [isBlinking, setIsBlinking] = useState(false)
  const [isTailWagging, setIsTailWagging] = useState(false)
  const [isItemBobbing, setIsItemBobbing] = useState(false)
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

    // Set up tail wagging interval
    const wagInterval = setInterval(() => {
      setIsTailWagging(true)
      setTimeout(() => setIsTailWagging(false), 2500)
    }, 8000)

    // Set up item bobbing interval
    const bobInterval = setInterval(() => {
      setIsItemBobbing(true)
      setTimeout(() => setIsItemBobbing(false), 1500)
    }, 6000)

    // Set up speech bubble interval
    const speechInterval = setInterval(() => {
      setShowSpeech(true)
      setTimeout(() => setShowSpeech(false), 3000)
    }, 15000)

    return () => {
      clearInterval(blinkInterval)
      clearInterval(wagInterval)
      clearInterval(bobInterval)
      clearInterval(speechInterval)
    }
  }, [])

  if (!isMounted) return null

  return (
    <div className="fixed bottom-4 right-4 z-40 pointer-events-none select-none md:bottom-8 md:right-8">
      <div className="relative w-28 h-28 md:w-36 md:h-36">
        {/* SVG Cat - Using SVG for smoother outlines and better visual quality */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full"
          style={{ filter: "drop-shadow(0px 2px 4px rgba(0,0,0,0.1))" }}
        >
          {/* Tail */}
          <motion.path
            d="M60,130 Q40,120 30,100 Q25,85 35,80 Q45,75 55,90 Q65,105 70,120 Z"
            fill={isDark ? "#E2D7F0" : "#FFF5E0"}
            stroke={isDark ? "#9F8FBC" : "#E6C9A8"}
            strokeWidth="2"
            animate={
              isTailWagging
                ? {
                    d: [
                      "M60,130 Q40,120 30,100 Q25,85 35,80 Q45,75 55,90 Q65,105 70,120 Z",
                      "M60,130 Q50,110 50,90 Q55,75 65,75 Q75,75 75,90 Q75,105 70,120 Z",
                      "M60,130 Q40,120 30,100 Q25,85 35,80 Q45,75 55,90 Q65,105 70,120 Z",
                    ],
                  }
                : {}
            }
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Body - Fluffy and round */}
          <ellipse
            cx="110"
            cy="130"
            rx="50"
            ry="40"
            fill={isDark ? "#E2D7F0" : "#FFF5E0"}
            stroke={isDark ? "#9F8FBC" : "#E6C9A8"}
            strokeWidth="2"
          />

          {/* Head - Round and cute */}
          <circle
            cx="110"
            cy="90"
            r="40"
            fill={isDark ? "#E2D7F0" : "#FFF5E0"}
            stroke={isDark ? "#9F8FBC" : "#E6C9A8"}
            strokeWidth="2"
          />

          {/* Left Ear */}
          <path
            d="M80,65 Q75,45 90,50 Q105,55 100,70 Z"
            fill={isDark ? "#D1C2E0" : "#FFE8CC"}
            stroke={isDark ? "#9F8FBC" : "#E6C9A8"}
            strokeWidth="2"
          />

          {/* Right Ear */}
          <path
            d="M140,65 Q145,45 130,50 Q115,55 120,70 Z"
            fill={isDark ? "#D1C2E0" : "#FFE8CC"}
            stroke={isDark ? "#9F8FBC" : "#E6C9A8"}
            strokeWidth="2"
          />

          {/* Inner Ear Details */}
          <path d="M85,60 Q85,52 90,55 Q95,58 92,65 Z" fill={isDark ? "#C1A9D6" : "#FFDAB9"} stroke="none" />
          <path d="M135,60 Q135,52 130,55 Q125,58 128,65 Z" fill={isDark ? "#C1A9D6" : "#FFDAB9"} stroke="none" />

          {/* Left Paw */}
          <ellipse
            cx="80"
            cy="160"
            rx="15"
            ry="10"
            fill={isDark ? "#D1C2E0" : "#FFE8CC"}
            stroke={isDark ? "#9F8FBC" : "#E6C9A8"}
            strokeWidth="2"
          />

          {/* Right Paw - Holding a star */}
          <ellipse
            cx="140"
            cy="160"
            rx="15"
            ry="10"
            fill={isDark ? "#D1C2E0" : "#FFE8CC"}
            stroke={isDark ? "#9F8FBC" : "#E6C9A8"}
            strokeWidth="2"
          />

          {/* Star in paw */}
          <motion.g
            animate={
              isItemBobbing
                ? {
                    y: [0, -5, 0],
                    rotate: [0, 10, 0],
                  }
                : {}
            }
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <path
              d="M140,145 L143,138 L150,137 L145,132 L146,125 L140,128 L134,125 L135,132 L130,137 L137,138 Z"
              fill={isDark ? "#FFD700" : "#FFB347"}
              stroke={isDark ? "#FFA500" : "#FF8C00"}
              strokeWidth="1"
            />
            {/* Star sparkle */}
            <circle cx="143" cy="132" r="1" fill="white" />
            <circle cx="137" cy="130" r="0.8" fill="white" />
          </motion.g>

          {/* Face */}
          <g>
            {/* Left Eye */}
            <AnimatePresence>
              {!isBlinking ? (
                <>
                  {/* Open Eye */}
                  <ellipse cx="95" cy="90" rx="8" ry="10" fill="white" stroke="#333" strokeWidth="1" />
                  <circle cx="95" cy="90" r="5" fill="#333" />
                  {/* Eye Sparkles */}
                  <circle cx="97" cy="87" r="2" fill="white" />
                  <circle cx="93" cy="92" r="1" fill="white" />
                </>
              ) : (
                <>
                  {/* Closed Eye */}
                  <path d="M87,90 Q95,85 103,90" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
                </>
              )}
            </AnimatePresence>

            {/* Right Eye */}
            <AnimatePresence>
              {!isBlinking ? (
                <>
                  {/* Open Eye */}
                  <ellipse cx="125" cy="90" rx="8" ry="10" fill="white" stroke="#333" strokeWidth="1" />
                  <circle cx="125" cy="90" r="5" fill="#333" />
                  {/* Eye Sparkles */}
                  <circle cx="127" cy="87" r="2" fill="white" />
                  <circle cx="123" cy="92" r="1" fill="white" />
                </>
              ) : (
                <>
                  {/* Closed Eye */}
                  <path d="M117,90 Q125,85 133,90" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
                </>
              )}
            </AnimatePresence>

            {/* Nose */}
            <path d="M110,100 L105,105 H115 Z" fill={isDark ? "#9F8FBC" : "#FFB6C1"} stroke="#333" strokeWidth="1" />

            {/* Mouth */}
            <path d="M105,110 Q110,115 115,110" fill="none" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />

            {/* Whiskers */}
            <line x1="75" y1="100" x2="95" y2="105" stroke="#555" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
            <line x1="75" y1="105" x2="95" y2="107" stroke="#555" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
            <line
              x1="145"
              y1="100"
              x2="125"
              y2="105"
              stroke="#555"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.6"
            />
            <line
              x1="145"
              y1="105"
              x2="125"
              y2="107"
              stroke="#555"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.6"
            />

            {/* Blush */}
            <ellipse cx="90" cy="105" rx="7" ry="4" fill={isDark ? "#C993C9" : "#FFB6C1"} opacity="0.5" />
            <ellipse cx="130" cy="105" rx="7" ry="4" fill={isDark ? "#C993C9" : "#FFB6C1"} opacity="0.5" />
          </g>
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
                <span>にゃー! ✨</span>
                <div
                  className={`absolute -bottom-4 right-0 w-4 h-4 ${
                    isDark ? "bg-slate-800" : "bg-white"
                  } transform rotate-45`}
                ></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
