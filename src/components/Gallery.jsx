import { motion } from 'framer-motion'
import { fadeUp } from './motion.js'

export default function Gallery(){
  const photos = [
    "https://images.unsplash.com/photo-1526566762798-8fac9c07aa98?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517230878791-4d28214057c2?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop",
  ];
  return (
    <section id="gallery" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <h2 className="font-display text-3xl">Gallery</h2>
          <p className="mt-4 opacity-90">A glimpse at the vibe — happy crowds, big singalongs, and the moment you hit that chorus.</p>
          <div className="mt-8 columns-2 md:columns-3 gap-4 [column-fill:balance]">
            {photos.map((src, i) => (
              <img key={i} src={src} alt="Karaoke moment" loading="lazy" className="mb-4 w-full rounded-2xl break-inside-avoid" />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
