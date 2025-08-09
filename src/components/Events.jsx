import { motion } from 'framer-motion'
import { fadeUp } from './motion.js'

function EventCard({ title, desc, tag }){
  return (
    <motion.div {...fadeUp} className="relative border rounded-2xl p-6 overflow-hidden" style={{ borderColor: "var(--accent)" }}>
      <span className="absolute top-3 right-3 text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full"
            style={{ color: "var(--accent)", border: "1px solid var(--accent)" }}>{tag}</span>
      <h3 className="font-display text-xl">{title}</h3>
      <p className="mt-2 text-sm opacity-90">{desc}</p>
    </motion.div>
  )
}

export default function Events(){
  return (
    <section id="events" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <h2 className="font-display text-3xl">Events & Specials</h2>
          <p className="mt-4 opacity-90 max-w-3xl">
            Build your perfect lineup. Choose theme nights, duet battles, or a rapid-fire sing-off.
            Ask about custom playlists and branded graphics for your screens.
          </p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <EventCard title="Throwback Thursday" desc="90s–2000s anthems all night" tag="Popular" />
            <EventCard title="Power Ballad Hour" desc="Big choruses. Bigger vibes." tag="Signature" />
            <EventCard title="Office Idol" desc="Team vs. team with live scoring" tag="Corporate" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
