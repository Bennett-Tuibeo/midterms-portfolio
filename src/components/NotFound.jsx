import { Link } from 'react-router-dom'
import Section from './Section'

export default function NotFound() {
  return (
    <Section id="not-found" title="Page not found">
      <p className="text-lg">That page doesn't exist.</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-crimson px-6 py-3 font-semibold text-bone hover:opacity-90 dark:bg-ember dark:text-void">
        Back home
      </Link>
    </Section>
  )
}
