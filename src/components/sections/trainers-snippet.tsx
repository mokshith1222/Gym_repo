"use client"

import { motion } from "framer-motion"
import { Globe, MessageCircle } from "lucide-react"

const trainers = [
  {
    name: "Marcus Johnson",
    specialty: "Strength & Conditioning",
    experience: "10+ Years",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Sarah Williams",
    specialty: "Functional Training",
    experience: "8 Years",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop", // placeholder
  },
  {
    name: "David Chen",
    specialty: "Bodybuilding",
    experience: "12 Years",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop", // placeholder
  },
  {
    name: "Elena Rodriguez",
    specialty: "HIIT & Cardio",
    experience: "7 Years",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop",
  },
]

export function TrainersSnippet() {
  return (
    <section className="py-24 bg-card border-b border-border">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6"
          >
            Meet Our <span className="text-primary">Experts</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Our elite team of certified trainers are here to guide, motivate, and push you to achieve your absolute best.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-3xl overflow-hidden bg-background border border-border"
            >
              <div className="relative h-80 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  style={{ backgroundImage: `url(${trainer.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100" />
                
                {/* Social links reveal on hover */}
                <div className="absolute bottom-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 z-20">
                  <a href="#" className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-white hover:text-primary transition-colors shadow-lg">
                    <Globe className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-white hover:text-primary transition-colors shadow-lg">
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>
              
              <div className="p-6 relative z-10 bg-card border-t border-border -mt-4 rounded-t-3xl transition-transform duration-300 group-hover:-translate-y-4 group-hover:bg-primary">
                <h3 className="text-xl font-bold uppercase tracking-wide mb-1 group-hover:text-white transition-colors">{trainer.name}</h3>
                <p className="text-primary font-medium text-sm mb-2 group-hover:text-white/80 transition-colors">{trainer.specialty}</p>
                <p className="text-muted-foreground text-sm group-hover:text-white/70 transition-colors">Experience: {trainer.experience}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
