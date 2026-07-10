import { experience } from '../data'

export default function Experience() {
  return (
    <section id="work" className="bg-ink py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <p className="font-body text-sm font-semibold text-gold uppercase tracking-wide mb-3">Experience</p>
        <h2 className="font-display text-3xl md:text-5xl font-semibold text-cream mb-14">The work so far</h2>
        <div className="space-y-12">
          {experience.map((e) => (
            <div key={e.role} className="border-t border-cream/15 pt-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="font-display text-xl md:text-2xl text-cream">{e.role}</h3>
                <span className="font-body text-xs text-gold">{e.period}</span>
              </div>
              <p className="font-body text-sm text-cream/60 mb-4">{e.org} · {e.location}</p>
              <ul className="space-y-2">
                {e.bullets.map((b) => (
                  <li key={b} className="font-body text-sm text-cream/80 flex gap-3 leading-relaxed">
                    <span className="text-teal shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-teal inline-block" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
