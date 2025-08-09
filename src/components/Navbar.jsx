import RockstarLogo from './RockstarLogo.jsx'
import CTAButton from './CTAButton.jsx'

export default function Navbar(){
  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#events", label: "Events" },
    { href: "#parties", label: "Parties" },
    { href: "#gallery", label: "Gallery" },
    { href: "#reviews", label: "Reviews" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <div className="fixed top-0 inset-x-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/40 bg-black/60 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <a href="#home" className="flex items-center gap-3 group">
          <RockstarLogo className="w-36" />
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}
               className="text-sm font-semibold opacity-90 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent focus:ring-[var(--accent)]">
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="hidden sm:inline-block">
          <CTAButton label="Book Now" />
        </a>
      </div>
    </div>
  )
}
