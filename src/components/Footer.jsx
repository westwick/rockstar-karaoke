export default function Footer(){
  return (
    <footer className="py-10 text-xs opacity-70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Rockstar Karaoke, San Antonio. All rights reserved.</p>
        <p>Built for performance. Stock photos via Unsplash. Replace contact placeholders before launch.</p>
      </div>
    </footer>
  )
}
