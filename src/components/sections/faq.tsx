"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What are your membership options?",
    answer: "We offer three main tiers: Basic (Gym Access only), Premium (Includes Group Classes and 1 PT session), and Elite (Unlimited Classes, 4 PT sessions, and Guest Privileges). All memberships are flexible with no long-term commitments required."
  },
  {
    question: "Do you offer personal training?",
    answer: "Yes, we have a team of certified expert trainers who specialize in various disciplines including strength training, functional fitness, bodybuilding, and weight loss. You can book sessions individually or as part of our Premium/Elite packages."
  },
  {
    question: "What are your opening hours?",
    answer: "Texas Gym is open daily. We open early for the morning crowd and stay open late until 1:00 AM to accommodate all schedules."
  },
  {
    question: "What is your cancellation policy?",
    answer: "We believe in flexibility. You can cancel your membership at any time with a 30-day notice. There are no hidden cancellation fees or difficult hoops to jump through."
  },
  {
    question: "Can I bring a guest?",
    answer: "Guest privileges are included in our Elite membership plan. If you are on a Basic or Premium plan, you can purchase a day pass for your guest at the front desk."
  }
]

export function Faq() {
  return (
    <section className="py-24 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3 sticky top-32">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6"
            >
              Frequently Asked <span className="text-primary">Questions</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg mb-8"
            >
              Have a question about joining Texas Gym? Find answers to our most common inquiries here.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:w-2/3 w-full"
          >
            <Accordion className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-card border border-border px-6 py-2 rounded-2xl data-[state=open]:border-primary/50 transition-colors"
                >
                  <AccordionTrigger className="text-left text-lg font-bold hover:no-underline hover:text-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pt-2 pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
