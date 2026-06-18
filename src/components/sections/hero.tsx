"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Star } from "lucide-react"

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Parallax Effect */}
      <motion.div 
        className="absolute inset-0 z-0 origin-center"
        style={{ y, opacity }}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/60 to-background" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-6 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-bold tracking-widest uppercase mb-6 shadow-[0_0_20px_rgba(185,28,28,0.3)]">
            Texas Gym Elite
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl md:text-8xl lg:text-[9rem] font-black uppercase tracking-tighter text-white mb-6 leading-[0.9]"
        >
          Dominate Your.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            Potential.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 font-medium leading-relaxed"
        >
          Join the top 1% of Dallas athletes. We provide the aggressive atmosphere, premium equipment, and elite coaching you need to shatter your limits.
        </motion.p>
        
        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center justify-center gap-2 mb-10"
        >
          <div className="flex text-primary">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <span className="text-sm font-bold text-gray-300 uppercase tracking-wide">Rated 4.6/5 by 240+ Locals</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link href="/memberships">
            <Button size="lg" className="h-16 px-10 text-lg font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform w-full sm:w-auto shadow-[0_0_30px_-5px_rgba(185,28,28,0.6)]">
              Claim Your Spot
            </Button>
          </Link>
          <Link href="/facilities">
            <Button variant="outline" size="lg" className="h-16 px-10 text-lg font-bold uppercase tracking-wider rounded-full border-2 hover:bg-white hover:text-black hover:scale-105 transition-all w-full sm:w-auto backdrop-blur-sm bg-black/20">
              Inside The Club
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
    </section>
  )
}
