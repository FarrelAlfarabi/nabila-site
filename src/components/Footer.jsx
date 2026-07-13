import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="bg-ink py-10">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-display text-lg font-semibold text-cream">Nabila Nur Fitri Amalina Siregar</span>
        <p className="font-body text-xs text-cream/50">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  )
}
