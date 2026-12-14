import Section from './Section'
import { contactLinks } from '../data/content'

function ContactCard({ label, value, href, mark, external }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="flex items-center gap-4 rounded-2xl border border-brass/50 bg-black/5 p-5 transition hover:border-crimson dark:bg-white/5 dark:hover:border-ember"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brass font-display text-lg font-bold">
        {mark}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-lg font-bold">{label}</span>
        <span className="block truncate text-mist">{value}</span>
      </span>
    </a>
  )
}

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-prose text-lg leading-relaxed">
        Open to internships, collaborations and feedback on my projects. Pick whichever channel suits you.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {contactLinks.map((link) => (
          <ContactCard key={link.id} {...link} />
        ))}
      </div>
    </Section>
  )
}
