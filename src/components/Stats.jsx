import { stats } from '../data'

export default function Stats() {
  return (
    <section className="bg-gold py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-[0.8fr_1.2fr] gap-12 items-center">
        <div>
          <p className="font-body text-sm font-semibold text-ink/70 uppercase tracking-wide mb-3">By the numbers</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
            A short career, already shaped by results
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {stats.map((s) => (
            <div key={s.value} className="bg-cream/60 rounded-3xl p-6 text-center">
              <p className="font-display text-4xl md:text-5xl font-semibold text-ink">{s.value}</p>
              <p className="font-body text-xs md:text-sm text-ink/70 mt-2 whitespace-pre-line leading-snug">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
