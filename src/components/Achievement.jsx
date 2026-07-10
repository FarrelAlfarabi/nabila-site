import { Trophy } from 'lucide-react'
import { achievement } from '../data'

export default function Achievement() {
  return (
    <section className="bg-coral/35 py-20 md:py-24">
      <div className="max-w-4xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="w-16 h-16 bg-ink rounded-full flex items-center justify-center shrink-0">
          <Trophy size={26} className="text-gold" />
        </div>
        <div>
          <p className="font-display text-xl md:text-2xl font-semibold text-ink">{achievement.title}</p>
          <p className="font-body text-sm font-semibold text-coral-dark mt-1">{achievement.event}</p>
          <p className="font-body text-sm text-ink/70 mt-2 max-w-xl leading-relaxed">{achievement.detail}</p>
        </div>
      </div>
    </section>
  )
}
