import { ArrowUpRight } from 'lucide-react'
import { highlights } from '../data'

const bg = { teal: 'bg-teal/30', coral: 'bg-coral/40', gold: 'bg-gold/40' }
const tagBg = { teal: 'bg-teal-dark text-cream', coral: 'bg-coral-dark text-cream', gold: 'bg-gold-dark text-ink' }

export default function Highlights() {
  return (
    <section id="highlights" className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
      <p className="font-body text-sm font-semibold text-coral-dark uppercase tracking-wide mb-3">Highlights</p>
      <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink max-w-xl mb-14">
        Projects worth a second look
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {highlights.map((h) => (
          <div key={h.title} className={`${bg[h.color]} rounded-4xl p-7 flex flex-col justify-between min-h-[260px]`}>
            <div>
              <span className={`inline-block font-body text-xs font-semibold px-3 py-1 rounded-full ${tagBg[h.color]}`}>
                {h.tag}
              </span>
              <h3 className="font-display text-xl font-semibold text-ink mt-4">{h.title}</h3>
              <p className="font-body text-sm text-ink/70 mt-2 leading-relaxed">{h.detail}</p>
            </div>
            <span className="inline-flex items-center gap-1 font-body text-sm font-semibold text-ink mt-6">
              See details <ArrowUpRight size={16} />
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
