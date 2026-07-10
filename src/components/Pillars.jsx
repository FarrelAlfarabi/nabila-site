import { Search, CalendarCheck, PenLine } from 'lucide-react'
import { pillars } from '../data'

const icons = { Research: Search, Activation: CalendarCheck, Content: PenLine }
const bg = { teal: 'bg-teal/40', coral: 'bg-coral/50', gold: 'bg-gold/50' }

export default function Pillars() {
  return (
    <section id="do" className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
      <p className="font-body text-sm font-semibold text-coral-dark uppercase tracking-wide mb-3">What I do</p>
      <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink max-w-xl mb-14">
        Where marketing meets real product knowledge
      </h2>
      <div className="grid sm:grid-cols-3 gap-6">
        {pillars.map((p) => {
          const Icon = icons[p.tag]
          return (
            <div key={p.title} className={`${bg[p.color]} rounded-4xl p-7 flex flex-col gap-5 border border-ink/5`}>
              <div className="w-12 h-12 bg-ink rounded-2xl flex items-center justify-center">
                <Icon size={22} className="text-cream" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">{p.title}</h3>
                <p className="font-body text-sm text-ink/70 mt-2 leading-relaxed">{p.detail}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
