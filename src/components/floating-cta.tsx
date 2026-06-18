"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Dumbbell } from "lucide-react"
import Link from "next/link"

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      // Show CTA after scrolling down 500px
      if (window.scrollY > 500) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="fixed bottom-6 right-6 z-50 md:bottom-10 md:right-10 flex flex-col items-end gap-4"
        >
          <Link href="/memberships">
            <button className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-6 py-4 font-bold text-white shadow-[0_0_40px_-10px_rgba(220,38,38,0.8)] transition-all hover:scale-105 hover:shadow-[0_0_60px_-15px_rgba(220,38,38,1)]">
              <span className="absolute inset-0 bg-white/20 translate-y-full transition-transform group-hover:translate-y-0 ease-out duration-300" />
              <Dumbbell className="w-5 h-5 relative z-10" />
              <span className="relative z-10 tracking-wide uppercase">Join Now</span>
              <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" />
            </button>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
