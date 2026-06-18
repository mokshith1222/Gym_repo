import { Hero } from "@/components/sections/hero"
import { Stats } from "@/components/sections/stats"
import { Features } from "@/components/sections/features"
import { FacilitiesSnippet } from "@/components/sections/facilities-snippet"
import { MembershipsSnippet } from "@/components/sections/memberships-snippet"
import { TrainersSnippet } from "@/components/sections/trainers-snippet"
import { Transformations } from "@/components/sections/transformations"
import { Testimonials } from "@/components/sections/testimonials"
import { Faq } from "@/components/sections/faq"
import { ContactSnippet } from "@/components/sections/contact-snippet"

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <FacilitiesSnippet />
      <MembershipsSnippet />
      <TrainersSnippet />
      <Transformations />
      <Testimonials />
      <Faq />
      <ContactSnippet />
    </>
  )
}
