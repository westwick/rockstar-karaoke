import { motion } from 'framer-motion'
import { fadeUp } from './motion.js'

export default function About(){
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <h2 className="font-display text-3xl">About Rockstar Karaoke</h2>
          <p className="mt-4 text-lg opacity-90">
            We bring a professional, concert-like karaoke show to venues and events across the San Antonio area.
            Our host Jon sets the tone — a charismatic MC with real stage presence and a killer voice.
            From the first track to the last encore, the energy never dips.
          </p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
            {["San Antonio–wide coverage","Flexible bookings for venues & events","Crystal-clear pro audio setup","Fast, friendly setup and teardown"].map((x) => (
              <li key={x} className="flex items-start gap-3">
                <span className="mt-1 inline-block w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
