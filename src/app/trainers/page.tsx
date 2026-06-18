"use client"

import { motion } from "framer-motion"
import { TrainersSnippet } from "@/components/sections/trainers-snippet"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function TrainersPage() {
  return (
    <div className="pt-12">
      <div className="container mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Expert <span className="text-primary">Coaching</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Our certified personal trainers are dedicated to helping you achieve your specific fitness goals through personalized coaching and motivation.
          </p>
        </motion.div>
      </div>

      <TrainersSnippet />

      <section className="py-24 bg-background border-b border-border">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8"
          >
            Ready to push your limits?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground mb-12"
          >
            Book a consultation with one of our expert trainers today and get a personalized roadmap to your goals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link href="/contact">
              <Button size="lg" className="h-16 px-12 text-xl font-bold uppercase tracking-wider rounded-full hover:scale-105 transition-transform shadow-[0_0_40px_-10px_rgba(220,38,38,0.5)]">
                Book a Session
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
