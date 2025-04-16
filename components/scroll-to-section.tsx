"use client"

import { useEffect } from "react"

interface ScrollToSectionProps {
  sectionId: string
}

export function useScrollToSection() {
  useEffect(() => {
    // Check if the URL has a hash on initial load
    if (window.location.hash) {
      const id = window.location.hash.substring(1)
      setTimeout(() => {
        const element = document.getElementById(id)
        if (element) {
          element.scrollIntoView({ behavior: "smooth" })
        }
      }, 100)
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return { scrollToSection }
}
