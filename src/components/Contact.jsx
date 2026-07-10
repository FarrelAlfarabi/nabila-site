import { useState } from 'react'
import { Send, Mail, Phone, Linkedin } from 'lucide-react'
import { profile } from '../data'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="bg-coral/45 py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6 md:px-10 grid md:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
        <div>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink mb-4">
            Ready to work together?
          </h2>
          <p className="font-body text-ink/70 mb-8 max-w-sm">
            Open to marketing roles, brand collaborations, and conversations about growth in the food
            and consumer space.
          </p>
          <div className="space-y-4">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 font-body text-sm font-medium text-ink hover:text-coral-dark transition-colors focus-ring rounded">
              <Mail size={18} /> {profile.email}
            </a>
            <a href={`tel:${profile.phone}`} className="flex items-center gap-3 font-body text-sm font-medium text-ink hover:text-coral-dark transition-colors focus-ring rounded">
              <Phone size={18} /> {profile.phone}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-body text-sm font-medium text-ink hover:text-coral-dark transition-colors focus-ring rounded">
              <Linkedin size={18} /> linkedin.com/in/nabilanurfitrias
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-cream rounded-4xl p-8 space-y-4">
          <div>
            <label htmlFor="name" className="font-body text-xs font-semibold text-ink/60 uppercase tracking-wide">Name</label>
            <input
              id="name" type="text" required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full mt-1.5 border-2 border-ink/10 rounded-xl px-4 py-2.5 font-body text-sm bg-white focus-ring focus:outline-none focus:border-coral-dark"
            />
          </div>
          <div>
            <label htmlFor="email" className="font-body text-xs font-semibold text-ink/60 uppercase tracking-wide">Email</label>
            <input
              id="email" type="email" required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full mt-1.5 border-2 border-ink/10 rounded-xl px-4 py-2.5 font-body text-sm bg-white focus-ring focus:outline-none focus:border-coral-dark"
            />
          </div>
          <div>
            <label htmlFor="message" className="font-body text-xs font-semibold text-ink/60 uppercase tracking-wide">Message</label>
            <textarea
              id="message" rows={4} required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full mt-1.5 border-2 border-ink/10 rounded-xl px-4 py-2.5 font-body text-sm bg-white focus-ring focus:outline-none focus:border-coral-dark resize-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-ink text-cream font-body text-sm font-semibold px-6 py-3 rounded-full hover:bg-ink/85 transition-colors focus-ring"
          >
            Send Message <Send size={15} />
          </button>
          <p className="font-body text-xs text-ink/50 pt-1">Opens your email client to send.</p>
        </form>
      </div>
    </section>
  )
}
