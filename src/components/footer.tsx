import Link from "next/link"
import { Globe, MessageCircle, Dumbbell } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <Dumbbell className="w-8 h-8 text-primary transition-transform group-hover:-rotate-12 duration-300" />
              <span className="text-2xl font-black tracking-tighter uppercase">
                Texas<span className="text-primary">Gym</span>
              </span>
            </Link>
            <p className="text-muted-foreground max-w-md">
              Join one of Dallas&apos;s trusted fitness communities and achieve your goals with modern equipment, expert trainers, and flexible membership options.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>

          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold tracking-wider uppercase">Quick Links</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li><Link href="/memberships" className="hover:text-primary transition-colors">Memberships</Link></li>
              <li><Link href="/trainers" className="hover:text-primary transition-colors">Personal Training</Link></li>
              <li><Link href="/facilities" className="hover:text-primary transition-colors">Facilities & Amenities</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold tracking-wider uppercase">Contact</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>2324 Oates Dr,<br />Dallas, TX 75228</li>
              <li>+1 214-328-8025</li>
              <li>Open daily<br />Closes at 1:00 AM</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Texas Gym. All rights reserved.</p>
          <div className="text-center md:text-right max-w-xl">
            <p className="text-xs opacity-60">
              Independent demo website concept created by M. Sai Mokshith Naik for presentation purposes only. This website is not affiliated with Texas Gym.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
