"use client"

import { motion } from "framer-motion"
import { ContactSnippet } from "@/components/sections/contact-snippet"

export default function ContactPage() {
  return (
    <div className="pt-12">
      <div className="container mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Contact <span className="text-primary">Us</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            We're here to answer any questions you have about our facilities, memberships, or personal training programs.
          </p>
        </motion.div>
      </div>

      <ContactSnippet />

      {/* Map Section */}
      <section className="h-[500px] w-full bg-muted relative">
        {/* Placeholder for Google Maps iframe */}
        <div className="absolute inset-0 flex items-center justify-center bg-card border-t border-border">
          <div className="text-center">
            <h3 className="text-2xl font-bold uppercase tracking-wide text-muted-foreground mb-2">Interactive Map</h3>
            <p className="text-muted-foreground">2324 Oates Dr, Dallas, TX 75228</p>
            <p className="text-xs text-muted-foreground/50 mt-4">(Google Maps Integration Placeholder)</p>
          </div>
        </div>
      </section>
    </div>
  )
}
