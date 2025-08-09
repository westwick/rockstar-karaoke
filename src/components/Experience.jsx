import { motion } from 'framer-motion'
import { fadeUp } from './motion.js'

function Feature({ label, value }){
  return (
    <div className="border rounded-2xl p-4" style={{ borderColor: "var(--accent)" }}>
      <div className="text-xs uppercase tracking-wider opacity-70">{label}</div>
      <div className="mt-1 font-semibold">{value}</div>
    </div>
  )
}

function InfoCard({ title, bullets }){
  return (
    <motion.div {...fadeUp} className="rounded-2xl p-5 border" style={{ borderColor: "var(--accent)" }}>
      <h3 className="font-display text-xl">{title}</h3>
      <ul className="mt-2 space-y-1 text-sm opacity-90">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2">
            <span className="mt-1 inline-block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
            {b}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function Experience(){
  return (
    <section id="experience" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-display text-3xl">The Rockstar Experience</h2>
            <p className="mt-4 opacity-90">
              Expect a modern song library with crowd-pleasers and deep cuts, pro-grade microphones, and a dynamic show flow —
              Jon keeps transitions tight, engages the room, and gets every voice on stage.
              We tailor set length, rotation rules, and pacing to your event’s vibe.
            </p>
            <dl className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
              <Feature label="Song Library" value="60,000+ tracks across genres" />
              <Feature label="Sound" value="Pro PA, EQ’d to the room" />
              <Feature label="Hosting" value="Jon: interactive, upbeat, effortless" />
              <Feature label="Setup Time" value="~45 minutes" />
            </dl>
          </div>
          <div className="grid gap-4">
            <InfoCard title="Corporate Events" bullets={["Team-builders","Holiday parties","Conferences & offsites"]} />
            <InfoCard title="Private Parties" bullets={["Birthdays","Anniversaries","Neighborhood block parties"]} />
            <InfoCard title="Venue Nights" bullets={["Bars & breweries","Apartment communities","College events"]} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
