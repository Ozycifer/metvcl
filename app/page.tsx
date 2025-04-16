"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { BookOpen, Mail, Github, Twitter, Linkedin, Menu, X, User, Code, Send, MessageCircle } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { AnimatedText } from "@/components/animated-text"
import { CherryBlossoms } from "@/components/cherry-blossoms"
import { TextTicker } from "@/components/text-ticker"
import { Sparkles } from "@/components/sparkles"
import { MusicPlayer } from "@/components/music-player"
import { FlanCatMascot } from "@/components/flan-cat-mascot"

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 dark:from-slate-900 dark:to-indigo-950 font-[Mochiy Pop One, Quicksand, sans-serif] transition-colors duration-500">
      {/* Cherry Blossoms Animation */}
      {isLoaded && <CherryBlossoms />}

      {/* Chibi Mascot */}
      <FlanCatMascot />

      {/* Music Player */}
      <MusicPlayer />

      {/* Sticky Navbar styled like a school chalkboard */}
      <nav className="sticky top-0 z-50 bg-slate-800/90 dark:bg-slate-900/90 backdrop-blur-sm border-b border-amber-300/20 dark:border-indigo-900/30 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-amber-200 hover:text-amber-100 transition-colors">
              <span className="text-rose-300">夕暮れ</span>プロフィール
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link
                href="#about"
                className="text-amber-100 hover:text-amber-200 transition-colors relative group"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                <span>About</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-200 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="#skills"
                className="text-amber-100 hover:text-amber-200 transition-colors relative group"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                <span>Skills</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-200 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="#projects"
                className="text-amber-100 hover:text-amber-200 transition-colors relative group"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                <span>Projects</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-200 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-amber-100 hover:text-amber-200 transition-colors"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-slate-800/95 backdrop-blur-sm border-b border-amber-300/20 dark:border-indigo-900/30"
          >
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-col space-y-4">
                <Link
                  href="#about"
                  className="text-amber-100 hover:text-amber-200 transition-colors py-2 px-4 rounded-lg hover:bg-slate-700/50"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
                    setIsMenuOpen(false)
                  }}
                >
                  About
                </Link>
                <Link
                  href="#skills"
                  className="text-amber-100 hover:text-amber-200 transition-colors py-2 px-4 rounded-lg hover:bg-slate-700/50"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })
                    setIsMenuOpen(false)
                  }}
                >
                  Skills
                </Link>
                <Link
                  href="#projects"
                  className="text-amber-100 hover:text-amber-200 transition-colors py-2 px-4 rounded-lg hover:bg-slate-700/50"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                    setIsMenuOpen(false)
                  }}
                >
                  Projects
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Text Ticker (Bulletin Board) */}
      <TextTicker />

      {/* Hero Section with sunset classroom background */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Sunset classroom"
            fill
            className="object-cover opacity-90 dark:opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-50 via-amber-100/30 to-transparent dark:from-slate-900 dark:via-indigo-950/40 dark:to-transparent"></div>

          {/* Sparkles */}
          <Sparkles />
        </div>

        <div className="container mx-auto px-4 z-10 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="mb-8">
            <AnimatedText
              text="Welcome to My Profile"
              className="text-4xl md:text-6xl font-bold text-amber-900 dark:text-amber-200 mb-4 drop-shadow-md"
              type="word"
              delay={0.2}
            />
            <AnimatedText
              text="A slice-of-life journey through my skills and projects"
              className="text-xl md:text-2xl text-amber-800 dark:text-amber-300 max-w-2xl mx-auto drop-shadow-sm"
              type="word"
              delay={0.5}
            />
          </motion.div>

          <motion.div
            className="mt-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            {/* Anime-style avatar with glow effect */}
            <div className="relative w-48 h-48 mx-auto">
              <div className="absolute inset-0 rounded-full bg-amber-300 dark:bg-amber-400/30 blur-md animate-pulse"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-slate-700 shadow-lg z-10">
                <Image src="/placeholder.svg?height=400&width=400" alt="Profile avatar" fill className="object-cover" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-amber-900 dark:text-amber-200 mt-4">Your Name</h2>
            <p className="text-lg text-amber-800 dark:text-amber-300 mt-2">Web Developer & Designer</p>
          </motion.div>

          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <button
              onClick={() => setIsContactOpen(!isContactOpen)}
              className="bg-amber-500 hover:bg-amber-600 dark:bg-amber-600 dark:hover:bg-amber-700 text-white px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-md flex items-center gap-2 mx-auto"
              aria-expanded={isContactOpen}
              aria-controls="contact-options"
            >
              <Send className="h-5 w-5" />
              Contact Me
            </button>
          </motion.div>
        </div>
      </section>

      {/* Contact Options with Animation */}
      <AnimatePresence>
        {isContactOpen && (
          <motion.section
            id="contact-options"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-20 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-8">
              <div className="max-w-3xl mx-auto bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl shadow-lg p-6 border border-amber-200/50 dark:border-indigo-800/50">
                <h3 className="text-xl font-semibold text-amber-900 dark:text-amber-200 mb-6 text-center">
                  Get In Touch
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <motion.a
                    href="mailto:email@example.com"
                    className="flex flex-col items-center p-4 bg-amber-100/50 dark:bg-slate-700/50 rounded-lg hover:bg-amber-200/50 dark:hover:bg-slate-600/50 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Mail className="h-8 w-8 text-amber-600 dark:text-amber-400 mb-2" />
                    <span className="text-amber-900 dark:text-amber-200">Email</span>
                    <span className="text-amber-700 dark:text-amber-300 text-sm mt-1">email@example.com</span>
                  </motion.a>
                  <motion.a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center p-4 bg-amber-100/50 dark:bg-slate-700/50 rounded-lg hover:bg-amber-200/50 dark:hover:bg-slate-600/50 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Github className="h-8 w-8 text-amber-600 dark:text-amber-400 mb-2" />
                    <span className="text-amber-900 dark:text-amber-200">GitHub</span>
                    <span className="text-amber-700 dark:text-amber-300 text-sm mt-1">@username</span>
                  </motion.a>
                  <motion.a
                    href="https://discord.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center p-4 bg-amber-100/50 dark:bg-slate-700/50 rounded-lg hover:bg-amber-200/50 dark:hover:bg-slate-600/50 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <MessageCircle className="h-8 w-8 text-amber-600 dark:text-amber-400 mb-2" />
                    <span className="text-amber-900 dark:text-amber-200">Discord</span>
                    <span className="text-amber-700 dark:text-amber-300 text-sm mt-1">username#0000</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* About Section */}
      <section id="about" className="py-16 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/3">
                <div className="relative">
                  <div className="absolute -top-3 -left-3 w-full h-full bg-amber-200 dark:bg-amber-700 rounded-lg transform rotate-3"></div>
                  <div className="relative bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md border border-amber-100 dark:border-slate-700 z-10">
                    <h3 className="text-xl font-bold text-amber-900 dark:text-amber-200 mb-4 flex items-center gap-2">
                      <User className="h-5 w-5 text-amber-500 dark:text-amber-400" />
                      About Me
                    </h3>
                    <p className="text-amber-800 dark:text-amber-300">
                      Hello! I'm a passionate web developer with a love for creating beautiful, functional websites.
                      When I'm not coding, you can find me sketching, reading manga, or exploring new cafés.
                    </p>
                  </div>
                </div>
              </div>
              <div className="md:w-2/3 mt-8 md:mt-0">
                <div className="bg-amber-50 dark:bg-slate-800 p-6 rounded-lg shadow-md border border-amber-100 dark:border-slate-700 relative">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-bl-lg flex items-center justify-center">
                    <span className="text-amber-500 dark:text-amber-400 text-xs font-bold">Note</span>
                  </div>
                  <h3 className="text-xl font-bold text-amber-900 dark:text-amber-200 mb-4">My Journey</h3>
                  <p className="text-amber-800 dark:text-amber-300 mb-4">
                    I started my coding journey 5 years ago and have been passionate about web development ever since. I
                    specialize in creating responsive, user-friendly websites and applications.
                  </p>
                  <div className="bg-white dark:bg-slate-700 p-4 rounded-lg border border-amber-100 dark:border-slate-600 italic text-amber-700 dark:text-amber-300">
                    <p>"The future belongs to those who believe in the beauty of their dreams."</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section styled like school notes */}
      <section id="skills" className="py-16 bg-amber-50/50 dark:bg-slate-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-amber-900 dark:text-amber-200 mb-12">
            <span className="border-b-4 border-amber-300 dark:border-amber-600 pb-2">My Skills</span>
          </h2>

          <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 transform rotate-1 border border-amber-200 dark:border-slate-700 relative">
            {/* Notebook binding */}
            <div className="absolute top-0 left-6 bottom-0 w-4 bg-amber-300 dark:bg-amber-700 rounded-full"></div>
            <div className="absolute top-1/4 left-6 w-8 h-4 bg-amber-400 dark:bg-amber-600 rounded-full transform -translate-x-1/2"></div>
            <div className="absolute top-2/4 left-6 w-8 h-4 bg-amber-400 dark:bg-amber-600 rounded-full transform -translate-x-1/2"></div>
            <div className="absolute top-3/4 left-6 w-8 h-4 bg-amber-400 dark:bg-amber-600 rounded-full transform -translate-x-1/2"></div>

            {/* Content */}
            <div className="ml-10 pt-4">
              <div className="border-b border-amber-100 dark:border-slate-700 py-4">
                <div className="flex items-center gap-3">
                  <BookOpen className="text-amber-500 dark:text-amber-400 h-6 w-6" />
                  <h3 className="text-xl font-semibold text-amber-900 dark:text-amber-200">Frontend Development</h3>
                </div>
                <div className="mt-3 pl-9 grid grid-cols-2 md:grid-cols-3 gap-2">
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    HTML/CSS
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    React
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    Next.js
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    Tailwind CSS
                  </span>
                </div>
              </div>

              <div className="border-b border-amber-100 dark:border-slate-700 py-4">
                <div className="flex items-center gap-3">
                  <BookOpen className="text-amber-500 dark:text-amber-400 h-6 w-6" />
                  <h3 className="text-xl font-semibold text-amber-900 dark:text-amber-200">Backend Development</h3>
                </div>
                <div className="mt-3 pl-9 grid grid-cols-2 md:grid-cols-3 gap-2">
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    Node.js
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    Express
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    MongoDB
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    PostgreSQL
                  </span>
                </div>
              </div>

              <div className="py-4">
                <div className="flex items-center gap-3">
                  <BookOpen className="text-amber-500 dark:text-amber-400 h-6 w-6" />
                  <h3 className="text-xl font-semibold text-amber-900 dark:text-amber-200">Design</h3>
                </div>
                <div className="mt-3 pl-9 grid grid-cols-2 md:grid-cols-3 gap-2">
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    Adobe XD
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    Photoshop
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm">
                    Illustration
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section styled like school club boards */}
      <section id="projects" className="py-16 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-amber-900 dark:text-amber-200 mb-12">
            <span className="border-b-4 border-amber-300 dark:border-amber-600 pb-2">My Projects</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Project 1 */}
            <motion.div
              className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden transform -rotate-1 hover:rotate-0 transition-all duration-300 border border-amber-200 dark:border-amber-900/50"
              whileHover={{
                y: -5,
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                scale: 1.02,
              }}
            >
              <div className="h-48 bg-amber-200 dark:bg-amber-900/30 relative">
                <Image src="/placeholder.svg?height=400&width=600" alt="Project 1" fill className="object-cover" />
                <div className="absolute top-2 right-2 bg-amber-500 text-white px-2 py-1 rounded-lg text-xs">
                  Featured
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-amber-900 dark:text-amber-200 mb-2">Project Name</h3>
                <p className="text-amber-800 dark:text-amber-300 mb-4">
                  A brief description of the project and what technologies were used.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-2 py-1 rounded-full text-xs">
                    React
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-2 py-1 rounded-full text-xs">
                    Node.js
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-2 py-1 rounded-full text-xs">
                    MongoDB
                  </span>
                </div>
                <div className="flex justify-between">
                  <Link
                    href="#"
                    className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 flex items-center gap-1 text-sm"
                  >
                    <Github className="h-4 w-4" />
                    View Code
                  </Link>
                  <Link
                    href="#"
                    className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 flex items-center gap-1 text-sm"
                  >
                    <Code className="h-4 w-4" />
                    Live Demo
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div
              className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden transform rotate-1 hover:rotate-0 transition-all duration-300 border border-amber-200 dark:border-amber-900/50"
              whileHover={{
                y: -5,
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                scale: 1.02,
              }}
            >
              <div className="h-48 bg-amber-200 dark:bg-amber-900/30 relative">
                <Image src="/placeholder.svg?height=400&width=600" alt="Project 2" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-amber-900 dark:text-amber-200 mb-2">Project Name</h3>
                <p className="text-amber-800 dark:text-amber-300 mb-4">
                  A brief description of the project and what technologies were used.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-2 py-1 rounded-full text-xs">
                    Next.js
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-2 py-1 rounded-full text-xs">
                    Tailwind
                  </span>
                  <span className="bg-amber-100 dark:bg-slate-700 text-amber-800 dark:text-amber-300 px-2 py-1 rounded-full text-xs">
                    Supabase
                  </span>
                </div>
                <div className="flex justify-between">
                  <Link
                    href="#"
                    className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 flex items-center gap-1 text-sm"
                  >
                    <Github className="h-4 w-4" />
                    View Code
                  </Link>
                  <Link
                    href="#"
                    className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 flex items-center gap-1 text-sm"
                  >
                    <Code className="h-4 w-4" />
                    Live Demo
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-100/50 dark:bg-slate-900/80 py-8 border-t border-amber-200/50 dark:border-amber-900/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-amber-800 dark:text-amber-300">
            &copy; {new Date().getFullYear()} Your Name | Made with 💖
          </p>
          <div className="flex justify-center space-x-4 mt-4">
            <a
              href="#"
              className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
            >
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
            <a
              href="#"
              className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
            >
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </a>
            <a
              href="#"
              className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
            >
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a
              href="#"
              className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
            >
              <Mail className="h-5 w-5" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
