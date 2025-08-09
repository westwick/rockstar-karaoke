import { motion } from 'framer-motion'
import { fadeUp } from './motion.js'

export default function Reviews(){
  const quotes = [
    { text: "Jon kept the energy sky-high. Best corporate party we’ve hosted.", name: "Marisa R.", meta: "Event Planner, Downtown SA" },
    { text: "Flawless sound. Seamless rotation. Our team’s already asking for a sequel.", name: "Connor D.", meta: "Operations, Tech Company" },
    { text: "I didn’t know karaoke could feel this polished. Unreal night!", name: "Janelle K.", meta: "Birthday Host" },
  ];
  return (
    <section id="reviews" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <h2 className="font-display text-3xl">Reviews</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {quotes.map((q, i) => (
              <blockquote key={i} className="border rounded-2xl p-6" style={{ borderColor: "var(--accent)" }}>
                <p>“{q.text}”</p>
                <footer className="mt-3 text-sm opacity-80">— {q.name}, {q.meta}</footer>
              </blockquote>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
