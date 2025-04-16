"use client"

import { useState, useRef, useEffect } from "react"
import { Music2, VolumeX } from "lucide-react"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  useEffect(() => {
    setIsMounted(true)

    // Create audio element
    audioRef.current = new Audio("/placeholder-audio.mp3")
    audioRef.current.loop = true
    audioRef.current.volume = 0.3

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const togglePlay = () => {
    if (!audioRef.current) return

    if (!hasInteracted) {
      setHasInteracted(true)
    }

    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch((error) => {
        console.error("Audio playback failed:", error)
      })
    }

    setIsPlaying(!isPlaying)
  }

  if (!isMounted) return null

  return (
    <motion.button
      onClick={togglePlay}
      className={`fixed bottom-4 left-4 z-40 p-3 rounded-full ${
        isDark ? (isPlaying ? "bg-amber-600" : "bg-slate-800") : isPlaying ? "bg-amber-400" : "bg-white"
      } shadow-md`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={isPlaying ? "Mute music" : "Play music"}
    >
      {isPlaying ? (
        <Music2 className={`h-5 w-5 ${isDark ? "text-white" : "text-amber-900"}`} />
      ) : (
        <VolumeX className={`h-5 w-5 ${isDark ? "text-amber-200" : "text-amber-600"}`} />
      )}

      {/* Visual music indicator */}
      {isPlaying && (
        <div className="absolute -top-1 -right-1">
          <div className="relative w-6 h-6">
            <motion.div
              className={`absolute bottom-0 left-0 w-1 ${isDark ? "bg-amber-200" : "bg-amber-500"} rounded-full`}
              animate={{ height: [2, 6, 2] }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, repeatType: "loop" }}
            />
            <motion.div
              className={`absolute bottom-0 left-2 w-1 ${isDark ? "bg-amber-200" : "bg-amber-500"} rounded-full`}
              animate={{ height: [4, 8, 4] }}
              transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY, repeatType: "loop", delay: 0.2 }}
            />
            <motion.div
              className={`absolute bottom-0 left-4 w-1 ${isDark ? "bg-amber-200" : "bg-amber-500"} rounded-full`}
              animate={{ height: [3, 7, 3] }}
              transition={{ duration: 0.9, repeat: Number.POSITIVE_INFINITY, repeatType: "loop", delay: 0.4 }}
            />
          </div>
        </div>
      )}
    </motion.button>
  )
}
