import { useState } from 'react'
import Section from './Section'
import { quests } from '../data/content'

const statusStyle = {
  Done: 'border-brass text-brass',
  Active: 'border-crimson text-crimson dark:border-ember dark:text-ember',
  Planned: 'border-mist text-mist',
}

function Quest({ quest, isOpen, onToggle }) {
  const { id, title, status, text } = quest
  return (
    <li className="border-b border-brass/30">
      <button
        onClick={() => onToggle(id)}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="font-display text-lg font-bold md:text-xl">{title}</span>
        <span className={`shrink-0 rounded-full border px-3 py-0.5 text-sm ${statusStyle[status]}`}>{status}</span>
      </button>
      {isOpen && (
        <p id={`${id}-panel`} className="max-w-prose pb-4 leading-relaxed text-mist">{text}</p>
      )}
    </li>
  )
}

export default function Quests() {
  const [openId, setOpenId] = useState(quests[0].id)
  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id))

  return (
    <Section id="quests" title="Quest Log">
      <p className="max-w-prose text-lg">What I'm learning now, what's next, and what I've finished.</p>
      <ul className="mt-6 border-t border-brass/30">
        {quests.map((quest) => (
          <Quest key={quest.id} quest={quest} isOpen={openId === quest.id} onToggle={toggle} />
        ))}
      </ul>
    </Section>
  )
}
