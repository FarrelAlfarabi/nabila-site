// Signature motif: an arched photo frame with an offset twin arch and a
// badge, echoing the arch-window portrait treatment from the design brief.
import { Sparkle } from 'lucide-react'

export default function ArchFrame() {
  return (
    <div className="relative w-full max-w-sm mx-auto aspect-[4/5]">
      <div
        className="absolute inset-x-6 inset-y-4 border-[3px] border-teal-dark/70 -rotate-6"
        style={{ borderRadius: '999px 999px 24px 24px' }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-coral/40 rotate-3 flex items-end justify-center overflow-hidden"
        style={{ borderRadius: '999px 999px 32px 32px' }}
      >
        <div className="w-full h-full flex items-center justify-center text-center px-8 -rotate-3">
          <span className="font-body text-xs text-ink/60 leading-relaxed">
            Portrait goes here
            <br />
            drop an image at
            <br />
            <code className="font-mono">/public/profile.jpg</code>
          </span>
        </div>
      </div>
      <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-gold rounded-full flex items-center justify-center border-4 border-cream shadow-sm">
        <Sparkle size={22} className="text-ink" fill="currentColor" />
      </div>
      <div className="absolute -top-2 -left-4 w-10 h-10 bg-ink rounded-full flex items-center justify-center border-4 border-cream">
        <span className="font-display text-cream text-sm">✓</span>
      </div>
    </div>
  )
}
