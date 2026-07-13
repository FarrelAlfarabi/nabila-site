import { ArrowRight, Download, MapPin } from 'lucide-react'
import ArchFrame from './ArchFrame'
import { profile } from '../data'

export default function Hero() {
  return (
    <section id="top" className="max-w-6xl mx-auto px-6 md:px-10 pt-14 pb-20 md:pt-20 md:pb-28">
      <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div>
          <p className="inline-flex items-center gap-2 font-body text-sm font-medium bg-teal/30 text-ink px-4 py-1.5 rounded-full mb-6">
            <MapPin size={14} /> {profile.location}
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] font-semibold text-ink">
            Turning insight
            <br />
            into <span className="text-coral-dark">brand growth</span>
            <span className="inline-block ml-2">→</span>
          </h1>
          <p className="font-body text-base md:text-lg text-ink/70 mt-6 max-w-lg">
            {profile.summary}
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-9">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gold text-ink font-body text-sm font-semibold px-6 py-3.5 rounded-full hover:bg-gold-dark transition-colors focus-ring"
            >
              Get In Touch <ArrowRight size={16} />
            </a>
            <a
              href="/Nabila Siregar CV.pdf"
              download
              className="inline-flex items-center gap-2 border-2 border-ink text-ink font-body text-sm font-semibold px-6 py-3.5 rounded-full hover:bg-ink hover:text-cream transition-colors focus-ring"
            >
              <Download size={16} /> Download CV
            </a>
          </div>
        </div>
        <ArchFrame />
      </div>
    </section>
  )
}
