"use client"

import { motion } from "framer-motion"
import { Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const plans = [
  {
    name: "Basic",
    price: "$39.99",
    period: "/mo",
    description: "Perfect for beginners starting their fitness journey.",
    features: [
      { name: "Full Gym Access", included: true },
      { name: "Locker Rooms", included: true },
      { name: "Free Wi-Fi", included: true },
      { name: "Group Classes", included: false },
      { name: "Personal Training", included: false },
      { name: "Guest Privileges", included: false },
    ],
    highlighted: false,
  },
  {
    name: "Premium",
    price: "$49.99",
    period: "/mo",
    description: "Our most popular plan with access to all classes.",
    features: [
      { name: "Full Gym Access", included: true },
      { name: "Locker Rooms", included: true },
      { name: "Free Wi-Fi", included: true },
      { name: "Group Classes", included: true },
      { name: "1 PT Session / mo", included: true },
      { name: "Guest Privileges", included: false },
    ],
    highlighted: true,
  },
  {
    name: "Elite",
    price: "$99.99",
    period: "/mo",
    description: "The ultimate fitness experience with all perks included.",
    features: [
      { name: "Full Gym Access", included: true },
      { name: "Locker Rooms & Spa", included: true },
      { name: "Free Wi-Fi", included: true },
      { name: "Unlimited Group Classes", included: true },
      { name: "4 PT Sessions / mo", included: true },
      { name: "Unlimited Guest Privileges", included: true },
    ],
    highlighted: false,
  },
]

export function MembershipsSnippet() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6"
          >
            Flexible <span className="text-primary">Memberships</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Choose the plan that fits your goals and lifestyle. No hidden fees, cancel anytime.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative rounded-3xl p-8 flex flex-col transition-all duration-300 hover:border-primary/50 ${
                plan.highlighted 
                  ? "bg-card border-2 border-primary shadow-[0_0_50px_-15px_rgba(220,38,38,0.4)] scale-105 z-10 h-[105%]" 
                  : "bg-card border border-border h-full"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
              
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold uppercase tracking-widest py-1 px-6 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-black uppercase tracking-wide mb-2">{plan.name}</h3>
              <p className="text-muted-foreground mb-6 h-10">{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-5xl font-black">{plan.price}</span>
                <span className="text-muted-foreground font-semibold">{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    {feature.included ? (
                      <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-muted text-muted-foreground flex items-center justify-center flex-shrink-0">
                        <X className="w-4 h-4" />
                      </div>
                    )}
                    <span className={feature.included ? "text-foreground font-medium" : "text-muted-foreground"}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>
              
              <Link href="/memberships" className="mt-auto">
                <Button 
                  className={`w-full rounded-full py-6 font-bold uppercase tracking-wider ${
                    plan.highlighted ? "bg-primary hover:bg-primary/90 text-white" : "variant-outline border-2"
                  }`}
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  Choose {plan.name}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
