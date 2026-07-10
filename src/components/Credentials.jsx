import { GraduationCap, Award, Users } from 'lucide-react'
import { education, certifications, organizations, skills } from '../data'

export default function Credentials() {
  return (
    <section id="credentials" className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
      <p className="font-body text-sm font-semibold text-coral-dark uppercase tracking-wide mb-3">Credentials</p>
      <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink max-w-xl mb-14">
        Education, certifications & organizations
      </h2>

      <div className="grid md:grid-cols-2 gap-6 mb-14">
        {education.map((ed) => (
          <div key={ed.degree} className="bg-teal/20 rounded-4xl p-7">
            <div className="w-10 h-10 bg-ink rounded-xl flex items-center justify-center mb-4">
              <GraduationCap size={18} className="text-cream" />
            </div>
            <p className="font-body text-xs font-semibold text-ink/50 uppercase tracking-wide mb-1">{ed.period}</p>
            <h3 className="font-display text-lg font-semibold text-ink leading-snug">{ed.degree}</h3>
            <p className="font-body text-sm text-ink/70 mt-1">{ed.org}</p>
            <p className="font-body text-sm font-semibold text-coral-dark mt-3">GPA {ed.gpa}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-10 mb-14">
        <div>
          <div className="flex items-center gap-2 mb-5">
            <Award size={18} className="text-gold-dark" />
            <h3 className="font-display text-xl font-semibold text-ink">Certifications</h3>
          </div>
          <ul className="space-y-3">
            {certifications.map((c) => (
              <li key={c.title} className="bg-gold/25 rounded-2xl px-5 py-3.5">
                <p className="font-body text-sm font-semibold text-ink">{c.title}</p>
                <p className="font-body text-xs text-ink/60 mt-0.5">{c.org}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-5">
            <Users size={18} className="text-coral-dark" />
            <h3 className="font-display text-xl font-semibold text-ink">Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((s) => (
              <span key={s} className="font-body text-sm border-2 border-ink/15 text-ink px-4 py-2 rounded-full">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-display text-xl font-semibold text-ink mb-6">Organizations</h3>
        <div className="space-y-8">
          {organizations.map((o) => (
            <div key={o.role} className="border-t border-ink/10 pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <p className="font-body text-sm font-semibold text-ink">{o.role}</p>
                <span className="font-body text-xs text-ink/50">{o.period}</span>
              </div>
              <p className="font-body text-xs text-ink/60 mb-3">{o.org}</p>
              <ul className="space-y-1.5">
                {o.bullets.map((b) => (
                  <li key={b} className="font-body text-sm text-ink/70 flex gap-2 leading-relaxed">
                    <span className="text-coral-dark shrink-0 mt-1.5 w-1 h-1 rounded-full bg-coral-dark inline-block" />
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
