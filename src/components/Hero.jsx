import { motion } from 'framer-motion'
import CTAButton from './CTAButton.jsx'
import { fadeUp } from './motion.js'

function HeroImg({ src, alt }){
  return (
    <motion.figure {...fadeUp} className="relative overflow-hidden rounded-2xl shadow-lg">
      <img src={src} alt={alt} loading="lazy" className="w-full h-44 sm:h-56 object-cover" />
      <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
    </motion.figure>
  )
}

export default function Hero(){
  return (
    <section id="home" className="relative isolate">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[var(--accent)]/15 via-transparent to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-36 pb-24">
        <motion.div {...fadeUp} className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl tracking-tight leading-tight">
              Be the Star of the Night in San Antonio
            </h1>
            <p className="mt-4 text-base sm:text-lg opacity-90 max-w-xl">
              Rockstar Karaoke is SA's high-energy karaoke experience for bars, venues, private parties, and corporate events — hosted by Jon, our charismatic emcee and powerhouse vocalist.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#contact"><CTAButton label="Book Your Date" /></a>
              <a href="#experience" className="text-sm underline underline-offset-4 opacity-90 hover:opacity-100">See the Experience</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Pro sound setup","Massive song library","Crowd-ready set flow","MC: Jon (5★ rated)"].map((chip) => (
                <span key={chip} className="text-xs border rounded-full px-3 py-1"
                  style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>
                  {chip}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {/* Replaced top-left image with a reliable Unsplash URL */}
            <HeroImg src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop" alt="Singer with microphone on stage" />
            <HeroImg src="https://images.unsplash.com/photo-1601582585289-6f2213f92354?q=80&w=1200&auto=format&fit=crop" alt="Microphone closeup under lights" />
            <HeroImg src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop" alt="Crowd cheering at a show" />
            <HeroImg src="https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?q=80&w=1200&auto=format&fit=crop" alt="Friends singing together" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
