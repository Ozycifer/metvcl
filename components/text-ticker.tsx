"use client"

import { motion } from "framer-motion"
import { useTheme } from "next-themes"

const messages = [
  "Thang nao co tien! ✨",
  "Nap tien vao donate cho tao! 📚",
  "It thi 5 qua trung! 🌸",
  "Nhieu thi 1 cai ten lua! 🍡",
  "Chung may hieu anh noi gi khong! ☀️",
]

export function TextTicker() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  return (
    <div
      className={`w-full py-2 ${isDark ? "bg-slate-800/80" : "bg-amber-100/80"} backdrop-blur-sm overflow-hidden border-y ${isDark ? "border-amber-900/30" : "border-amber-200"}`}
    >
      <div className="container mx-auto px-4 relative">
        {/* pins */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-2 h-2 rounded-full bg-amber-500 shadow-md"></div>
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-2 h-2 rounded-full bg-amber-500 shadow-md"></div>

        {/* ticker text */}
        <div className="overflow-hidden whitespace-nowrap mx-6">
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "-100%" }}
            transition={{
              duration: 40, // chạy chậm rãi
              ease: "linear",
              repeat: Infinity,
            }}
            className={`inline-block ${isDark ? "text-amber-200" : "text-amber-900"} font-medium text-sm md:text-base`}
          >
            {/* render 5 câu liên tiếp */}
            {messages.map((msg, i) => (
              <span key={i} className="mx-8 inline-block">
                {msg}
              </span>
            ))}

            {/* lặp thêm 1 lần nữa để tạo cảm giác liền mạch */}
         
          </motion.div>
        </div>
      </div>
    </div>
  )
}
