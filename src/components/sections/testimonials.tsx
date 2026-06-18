"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Alex M.",
    role: "Member since 2021",
    content: "The equipment here is top-notch. I've been to many gyms in Dallas, but Texas Gym has the best atmosphere and layout by far.",
    rating: 5,
  },
  {
    name: "Jessica R.",
    role: "Personal Training Client",
    content: "The trainers are incredibly professional and supportive. They helped me build a routine that actually works for my busy schedule.",
    rating: 5,
  },
  {
    name: "Marcus T.",
    role: "Powerlifter",
    content: "If you're serious about lifting, this is the place. Clean facility, great community, and enough racks that you're never waiting long.",
    rating: 5,
  },
]

export function Testimonials() {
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
            Member <span className="text-primary">Reviews</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex justify-center gap-1 mb-4 text-primary"
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-current" />
            ))}
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            4.6 / 5 Average Rating based on 240+ reviews.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background p-8 rounded-3xl border border-border shadow-sm hover:border-primary/50 transition-colors"
            >
              <div className="flex gap-1 text-primary mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-lg leading-relaxed mb-6 italic">"{testimonial.content}"</p>
              <div>
                <h4 className="font-bold uppercase tracking-wide">{testimonial.name}</h4>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
