import { worksWith } from '../data'

export default function LogoStrip() {
  return (
    <div className="bg-ink py-6">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
        {worksWith.map((name) => (
          <span key={name} className="font-display text-sm md:text-base text-cream/70 tracking-wide">
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}
