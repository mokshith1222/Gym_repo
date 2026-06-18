"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { MapPin, Phone, Clock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function ContactSnippet() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
      setTimeout(() => setIsSuccess(false), 5000)
    }, 1500)
  }

  return (
    <section className="py-24 bg-card border-b border-border">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6">
              Get in <span className="text-primary">Touch</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-12 max-w-md">
              Ready to start your fitness journey? Visit us today or send us a message to learn more about our memberships and facilities.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold uppercase tracking-wide mb-1">Location</h3>
                  <p className="text-muted-foreground leading-relaxed">2324 Oates Dr,<br />Dallas, TX 75228,<br />United States</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold uppercase tracking-wide mb-1">Phone</h3>
                  <p className="text-muted-foreground leading-relaxed">+1 214-328-8025</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold uppercase tracking-wide mb-1">Hours</h3>
                  <p className="text-muted-foreground leading-relaxed">Open daily<br />Closes at 1:00 AM</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card/50 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] border border-border shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
            
            <h3 className="text-3xl font-black uppercase tracking-wide mb-8 relative z-10">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="relative pt-2">
                <Input id="name" required placeholder=" " className="peer bg-transparent border-b-2 border-border border-x-0 border-t-0 rounded-none h-12 focus-visible:ring-0 focus-visible:border-primary px-0 text-lg shadow-none" />
                <Label htmlFor="name" className="absolute left-0 top-5 text-muted-foreground text-lg transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:text-primary peer-[&:not(:placeholder-shown)]:top-0 peer-[&:not(:placeholder-shown)]:text-xs cursor-text">
                  Full Name
                </Label>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative pt-2">
                  <Input id="email" type="email" required placeholder=" " className="peer bg-transparent border-b-2 border-border border-x-0 border-t-0 rounded-none h-12 focus-visible:ring-0 focus-visible:border-primary px-0 text-lg shadow-none" />
                  <Label htmlFor="email" className="absolute left-0 top-5 text-muted-foreground text-lg transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:text-primary peer-[&:not(:placeholder-shown)]:top-0 peer-[&:not(:placeholder-shown)]:text-xs cursor-text">
                    Email
                  </Label>
                </div>
                <div className="relative pt-2">
                  <Input id="phone" type="tel" placeholder=" " className="peer bg-transparent border-b-2 border-border border-x-0 border-t-0 rounded-none h-12 focus-visible:ring-0 focus-visible:border-primary px-0 text-lg shadow-none" />
                  <Label htmlFor="phone" className="absolute left-0 top-5 text-muted-foreground text-lg transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:text-primary peer-[&:not(:placeholder-shown)]:top-0 peer-[&:not(:placeholder-shown)]:text-xs cursor-text">
                    Phone (Optional)
                  </Label>
                </div>
              </div>
              
              <div className="relative pt-2 pb-4">
                <Textarea id="message" required placeholder=" " className="peer bg-transparent border-b-2 border-border border-x-0 border-t-0 rounded-none min-h-[100px] focus-visible:ring-0 focus-visible:border-primary px-0 text-lg shadow-none resize-none" />
                <Label htmlFor="message" className="absolute left-0 top-5 text-muted-foreground text-lg transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:text-primary peer-[&:not(:placeholder-shown)]:top-0 peer-[&:not(:placeholder-shown)]:text-xs cursor-text">
                  How can we help you?
                </Label>
              </div>
              
              <Button type="submit" disabled={isSubmitting} className="w-full h-16 rounded-full font-black uppercase tracking-widest text-lg hover:scale-[1.02] transition-transform shadow-[0_0_30px_-5px_rgba(185,28,28,0.4)]">
                {isSubmitting ? (
                  <span className="flex items-center gap-2">Sending...</span>
                ) : isSuccess ? (
                  <span className="flex items-center gap-2 text-green-400">Message Sent!</span>
                ) : (
                  <span className="flex items-center gap-2">Send Message <Send className="w-5 h-5 ml-2" /></span>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
