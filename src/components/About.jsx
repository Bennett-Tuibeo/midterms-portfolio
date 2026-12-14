import Section from './Section'
import { skills, journey } from '../data/content'

function SkillGroup({ group, items }) {
  return (
    <div>
      <h3 className="font-display text-xl font-bold">{group}</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-full border border-brass/60 px-3 py-1 text-sm">{item}</li>
        ))}
      </ul>
    </div>
  )
}

function JourneyStep({ title, text }) {
  return (
    <li className="relative border-l border-brass/60 pb-6 pl-6 last:pb-0">
      <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-crimson dark:bg-ember" />
      <h3 className="font-display text-xl font-bold">{title}</h3>
      <p className="mt-1 max-w-prose text-mist">{text}</p>
    </li>
  )
}

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="max-w-prose text-lg leading-relaxed">
            Currently, I am a second-year IT student within Asia Pacific College. Curious and Passionate with tinkering and creation,
              I love bringing ideas to life and learning how things actually work. From electronics to software, I enjoy exploring the world of technology and its endless possibilities.
          </p>
          <div className="mt-8 space-y-6">
            {skills.map(({ group, items }) => (
              <SkillGroup key={group} group={group} items={items} />
            ))}
          </div>
        </div>
        <ol>
          {journey.map(({ id, title, text }) => (
            <JourneyStep key={id} title={title} text={text} />
          ))}
        </ol>
      </div>
    </Section>
  )
}
