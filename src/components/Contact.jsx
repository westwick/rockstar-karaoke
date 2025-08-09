import { motion } from 'framer-motion'
import { fadeUp } from './motion.js'
import CTAButton from './CTAButton.jsx'
import { useState } from 'react'

export default function Contact(){
  const [open, setOpen] = useState(false)
  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center">
          <h2 className="font-display text-3xl">Contact & Booking</h2>
          <p className="mt-4 opacity-90">Ready to book Rockstar Karaoke for your event? Reach out and we’ll lock in the details.</p>
          <div className="mt-6 flex justify-center">
            <CTAButton onClick={() => setOpen(true)} label="View Phone & Email" />
          </div>
          <p className="mt-3 text-xs opacity-70">We’ll reply within one business day.</p>
        </motion.div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-2xl border bg-black/90 text-white p-6" style={{ borderColor: "var(--accent)" }}>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl">Get in touch</h3>
              <button onClick={() => setOpen(false)} aria-label="Close" className="text-sm opacity-80 hover:opacity-100">✕</button>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <p><span className="opacity-70">Phone:</span> <a href="tel:+12105550199" className="underline">(210) 555-0199</a></p>
              <p><span className="opacity-70">Email:</span> <a href="mailto:bookings@rockstarkaraoke.sa" className="underline">bookings@rockstarkaraoke.sa</a></p>
            </div>
            <div className="mt-6 text-right">
              <button onClick={() => setOpen(false)} className="px-3 py-1.5 rounded-xl border text-sm"
                style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
