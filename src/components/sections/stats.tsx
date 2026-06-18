"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useInView, useAnimation } from "framer-motion"
import { Star, Users, Clock, Award } from "lucide-react"

const stats = [
  { label: "Rating", value: 4.6, isDecimal: true, icon: Star },
  { label: "Reviews", value: 240, suffix: "+", icon: Users },
  { label: "Training Hours", value: 10000, suffix: "+", icon: Clock },
  { label: "Facility", value: 1, prefix: "#", icon: Award },
]

function AnimatedCounter({ value, isDecimal, duration = 2 }: { value: number, isDecimal?: boolean, duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  useEffect(() => {
    if (isInView) {
      let startTime: number | null = null;
      const animateCount = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        // Use an easeOutQuint curve for better animation
        const easeProgress = 1 - Math.pow(1 - progress, 5);
        setCount(easeProgress * value);
        if (progress < 1) {
          requestAnimationFrame(animateCount);
        }
      };
      requestAnimationFrame(animateCount);
    }
  }, [isInView, value, duration])

  return <span ref={ref}>{isDecimal ? count.toFixed(1) : Math.floor(count).toLocaleString()}</span>
}

export function Stats() {
  const controls = useAnimation()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [controls, isInView])

  return (
    <section className="py-20 bg-card border-y border-border" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial="hidden"
                animate={controls}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1, transition: { type: "spring", delay: index * 0.1, duration: 0.5 } }
                }}
                className="flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/50 transition-all shadow-sm hover:shadow-primary/5"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-4xl md:text-5xl font-black text-foreground mb-3 flex items-center">
                  {stat.prefix}
                  <AnimatedCounter value={stat.value} isDecimal={stat.isDecimal} />
                  {stat.suffix}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground uppercase tracking-widest font-bold">{stat.label}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
