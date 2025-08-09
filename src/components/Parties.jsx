import { motion } from 'framer-motion'
import { fadeUp } from './motion.js'
import CTAButton from './CTAButton.jsx'

export default function Parties(){
  return (
    <section id="parties" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="font-display text-3xl">Bookings & Packages</h2>
            <p className="mt-4 opacity-90">
              Tell us your headcount, venue type, and any must-sing tracks.
              We’ll confirm availability and craft a run-of-show that keeps the crowd engaged — start to encore.
            </p>
            <ul className="mt-6 text-sm space-y-2">
              <li>• Service area: Greater San Antonio</li>
              <li>• Lead time: Recommend 2+ weeks</li>
              <li>• Food & beverage: Provided by venue or client</li>
            </ul>
            <div className="mt-6">
              <a href="#contact"><CTAButton label="Check Availability" /></a>
            </div>
          </div>
          <div className="rounded-2xl border p-6" style={{ borderColor: "var(--accent)" }}>
            <h3 className="font-display text-xl">What We Provide</h3>
            <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {["Host Jon (MC & vocalist)","2x wireless mics + backups","Mixer + powered speakers","Display with lyrics","Extensive song catalog","Setup & teardown"].map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
