import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#do', label: 'What I Do' },
  { href: '#work', label: 'Experience' },
  { href: '#highlights', label: 'Highlights' },
  { href: '#credentials', label: 'Credentials' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${scrolled ? 'bg-cream/95 backdrop-blur-md shadow-sm' : 'bg-cream'}`}>
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 h-20">
        <a href="#top" className="font-display text-xl font-semibold text-ink focus-ring rounded">
          Nabila Nur Fitri Amalina Siregar
        </a>
        <div className="hidden md:flex items-center gap-8 font-body text-sm font-medium text-ink">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-coral-dark transition-colors focus-ring rounded">
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center bg-ink text-cream font-body text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-ink/85 transition-colors focus-ring"
        >
          Contact Me
        </a>
        <button
          className="md:hidden text-ink focus-ring rounded"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden bg-cream border-t border-ink/10 px-6 py-4 flex flex-col gap-4 font-body text-ink">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="focus-ring rounded">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="font-semibold focus-ring rounded">
            Contact Me
          </a>
        </div>
      )}
    </header>
  )
}
