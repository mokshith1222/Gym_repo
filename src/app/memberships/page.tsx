"use client"

import { motion } from "framer-motion"
import { MembershipsSnippet } from "@/components/sections/memberships-snippet"
import { Faq } from "@/components/sections/faq"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

function BmiCalculator() {
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [bmi, setBmi] = useState<number | null>(null)

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault()
    const h = parseFloat(height) / 100
    const w = parseFloat(weight)
    if (h > 0 && w > 0) {
      setBmi(w / (h * h))
    }
  }

  return (
    <div className="bg-card p-8 rounded-3xl border border-border shadow-sm mt-12">
      <h3 className="text-2xl font-black uppercase tracking-wide mb-6">BMI Calculator</h3>
      <form onSubmit={calculateBMI} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="height">Height (cm)</Label>
            <Input id="height" type="number" required value={height} onChange={(e) => setHeight(e.target.value)} className="bg-background rounded-xl" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input id="weight" type="number" required value={weight} onChange={(e) => setWeight(e.target.value)} className="bg-background rounded-xl" />
          </div>
        </div>
        <Button type="submit" className="w-full rounded-full uppercase tracking-widest font-bold">Calculate</Button>
      </form>
      {bmi && (
        <div className="mt-6 p-4 rounded-xl bg-primary/10 border border-primary/20 text-center">
          <p className="text-sm text-muted-foreground uppercase tracking-widest mb-1">Your BMI is</p>
          <p className="text-4xl font-black text-primary">{bmi.toFixed(1)}</p>
          <p className="text-sm mt-2 font-medium">
            {bmi < 18.5 ? "Underweight" : bmi < 24.9 ? "Normal weight" : bmi < 29.9 ? "Overweight" : "Obese"}
          </p>
        </div>
      )}
    </div>
  )
}

function PricingCalculator() {
  const [plan, setPlan] = useState(29.99)
  const [months, setMonths] = useState(1)

  return (
    <div className="bg-card p-8 rounded-3xl border border-border shadow-sm mt-12 lg:mt-0">
      <h3 className="text-2xl font-black uppercase tracking-wide mb-6">Pricing Calculator</h3>
      <div className="space-y-6">
        <div className="space-y-3">
          <Label>Select Plan</Label>
          <div className="grid grid-cols-3 gap-2">
            <Button variant={plan === 29.99 ? "default" : "outline"} onClick={() => setPlan(29.99)} className="rounded-xl">Basic</Button>
            <Button variant={plan === 49.99 ? "default" : "outline"} onClick={() => setPlan(49.99)} className="rounded-xl">Premium</Button>
            <Button variant={plan === 89.99 ? "default" : "outline"} onClick={() => setPlan(89.99)} className="rounded-xl">Elite</Button>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between">
            <Label>Duration (Months)</Label>
            <span className="font-bold text-primary">{months}</span>
          </div>
          <input 
            type="range" 
            min="1" max="12" 
            value={months} 
            onChange={(e) => setMonths(parseInt(e.target.value))}
            className="w-full accent-primary"
          />
        </div>
        <div className="pt-6 border-t border-border flex justify-between items-center">
          <span className="text-lg font-bold uppercase">Total Cost:</span>
          <span className="text-4xl font-black text-primary">${(plan * months).toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}

export default function MembershipsPage() {
  return (
    <div className="pt-12">
      <div className="container mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Join The <span className="text-primary">Club</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Invest in yourself. Browse our flexible membership plans and calculate your personalized fitness journey.
          </p>
        </motion.div>
      </div>

      <MembershipsSnippet />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">Calculate Your Goals</h2>
              <p className="text-muted-foreground mb-8">Use our built-in calculators to check your Body Mass Index (BMI) and estimate your membership costs upfront.</p>
              <BmiCalculator />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <PricingCalculator />
            </motion.div>
          </div>
        </div>
      </section>

      <Faq />
    </div>
  )
}
