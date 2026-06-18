"use client"

import { motion } from "framer-motion"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"

const transformations = [
  {
    name: "Michael T.",
    duration: "6 Months",
    quote: "Texas Gym completely changed my life. The trainers gave me a realistic plan and the community kept me accountable.",
    beforeImage: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop", // placeholder
    afterImage: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop", // placeholder
  },
  {
    name: "Sarah J.",
    duration: "1 Year",
    quote: "I've never felt stronger. The equipment and atmosphere here make you want to push harder every single day.",
    beforeImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "David W.",
    duration: "8 Months",
    quote: "Lost 40lbs and gained a new perspective on fitness. The Premium membership is worth every penny.",
    beforeImage: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=600&auto=format&fit=crop",
  }
]

export function Transformations() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6"
          >
            Real <span className="text-primary">Results</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Don't just take our word for it. See the incredible transformations from members of our community.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto px-4 md:px-12"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {transformations.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2 pl-4">
                  <div className="p-1 h-full">
                    <Card className="rounded-3xl overflow-hidden border-border bg-card h-full">
                      <CardContent className="p-0 flex flex-col h-full">
                        <div className="flex h-64 relative">
                          <div className="w-1/2 relative border-r-4 border-background">
                            <div className="absolute inset-0 bg-cover bg-center grayscale" style={{ backgroundImage: `url(${item.beforeImage})` }} />
                            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Before</div>
                          </div>
                          <div className="w-1/2 relative">
                            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${item.afterImage})` }} />
                            <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">After</div>
                          </div>
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold uppercase">{item.name}</h3>
                            <span className="text-primary font-bold text-sm bg-primary/10 px-3 py-1 rounded-full">{item.duration}</span>
                          </div>
                          <p className="text-muted-foreground italic leading-relaxed">"{item.quote}"</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious className="left-[-3rem] border-primary/50 text-primary hover:bg-primary hover:text-white" />
              <CarouselNext className="right-[-3rem] border-primary/50 text-primary hover:bg-primary hover:text-white" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  )
}
