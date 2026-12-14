import { Link } from 'react-router-dom'
import { profile } from '../data/content'
import PhotoFrame from './PhotoFrame'

export default function Hero() {
  const [first, last] = profile.name.split(' ')

  return (
    <section id="home" className="flex min-h-[80vh] items-center">
      {/* Mobile: one column (text, then photo). Desktop (md+): text left, photo right. */}
      <div className="mx-auto grid w-full max-w-5xl items-center gap-10 px-5 py-20 md:grid-cols-[1fr_auto] md:gap-16">
        <div className="text-center md:text-left">
          <p className="uppercase tracking-[0.3em] text-mist">{profile.role}</p>
          <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-none tracking-wide md:text-7xl">
            {first}
            <span className="block">{last}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed md:mx-0">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link to="/projects" className="rounded-full bg-crimson px-6 py-3 font-semibold text-bone hover:opacity-90 dark:bg-ember dark:text-void">
              See my projects
            </Link>
            <Link to="/contact" className="rounded-full border border-brass bg-bone/60 px-6 py-3 font-semibold hover:bg-brass/20 dark:bg-void/50">
              Get in touch
            </Link>
          </div>
        </div>
        <PhotoFrame />
      </div>
    </section>
  )
}
