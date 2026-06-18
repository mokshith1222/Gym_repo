"use client"

import { motion } from "framer-motion"
import { FacilitiesSnippet } from "@/components/sections/facilities-snippet"

export default function FacilitiesPage() {
  return (
    <div className="pt-12">
      <div className="container mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            World-Class <span className="text-primary">Facilities</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Explore our state-of-the-art workout zones. Every piece of equipment is meticulously maintained to provide you with the best training experience.
          </p>
        </motion.div>
      </div>

      <FacilitiesSnippet />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 text-center max-w-3xl">
           <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8"
          >
            Accessibility & Amenities
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-3xl border border-border"
            >
              <h3 className="text-xl font-bold uppercase mb-4 text-primary">Accessibility</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">• Wheelchair Accessible Entrance</li>
                <li className="flex items-center gap-2">• Wheelchair Accessible Parking</li>
                <li className="flex items-center gap-2">• Wheelchair Accessible Restroom</li>
                <li className="flex items-center gap-2">• Step-free pathways</li>
              </ul>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-3xl border border-border"
            >
              <h3 className="text-xl font-bold uppercase mb-4 text-primary">Amenities</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">• Premium Restrooms</li>
                <li className="flex items-center gap-2">• Secure Lockers</li>
                <li className="flex items-center gap-2">• Free High-Speed Wi-Fi</li>
                <li className="flex items-center gap-2">• Hydration Stations</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
