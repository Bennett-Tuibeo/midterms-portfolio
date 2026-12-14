import { useState, useMemo, useCallback } from 'react'
import Section from './Section'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import GithubRepos from './GithubRepos'
import { projects, categories } from '../data/content'

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter(
      ({ category: c, title, blurb, tags }) =>
        (category === 'All' || c === category) &&
        (!q || [title, blurb, ...tags].join(' ').toLowerCase().includes(q)),
    )
  }, [category, query])

  const closeModal = useCallback(() => setSelected(null), [])

  return (
    <Section id="projects" title="Projects">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-4 py-1 text-sm ${
                category === c
                  ? 'border-crimson bg-crimson text-bone dark:border-ember dark:bg-ember dark:text-void'
                  : 'border-brass/60 hover:bg-brass/20'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects or tags"
          aria-label="Search projects"
          className="w-full rounded border border-brass/60 bg-transparent px-3 py-2 md:w-64"
        />
      </div>

      {visible.length === 0 ? (
        <p className="mt-8 text-mist">No projects match. Clear the search or pick another category.</p>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelected} />
          ))}
        </ul>
      )}

      <GithubRepos />
      {selected && <ProjectModal project={selected} onClose={closeModal} />}
    </Section>
  )
}
