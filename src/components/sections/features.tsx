"use client"

import { motion, Variants } from "framer-motion"
import { ShieldCheck, Dumbbell, CreditCard, Sparkles, Accessibility, Clock } from "lucide-react"

const features = [
  {
    title: "Expert Trainers",
    description: "Our certified personal trainers are dedicated to helping you achieve your specific fitness goals through personalized coaching.",
    icon: ShieldCheck,
  },
  {
    title: "Modern Equipment",
    description: "Train with the latest, state-of-the-art strength and cardio equipment maintained to the highest standards.",
    icon: Dumbbell,
  },
  {
    title: "Flexible Memberships",
    description: "Choose from a variety of plans designed to fit your lifestyle, with no hidden fees and easy cancellation.",
    icon: CreditCard,
  },
  {
    title: "Clean Facilities",
    description: "We pride ourselves on providing a spotless, hygienic environment with continuous cleaning throughout the day.",
    icon: Sparkles,
  },
  {
    title: "Accessible Environment",
    description: "Fully wheelchair accessible entrances, parking, and restrooms ensure everyone can train comfortably.",
    icon: Accessibility,
  },
  {
    title: "Extended Hours",
    description: "Open daily until 1:00 AM, giving you the ultimate flexibility to work out whenever it suits your schedule.",
    icon: Clock,
  },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
}

export function Features() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6"
          >
            Why Choose <span className="text-primary">Texas Gym</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Experience a fitness environment designed for your success, featuring premium amenities, expert guidance, and an unbeatable community.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-[0_0_30px_-10px_rgba(220,38,38,0.2)]"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold tracking-wide mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
