export default function ProjectCard({ project, onOpen }) {
  const { title, blurb, tags, category } = project
  return (
    <li>
      <button
        onClick={() => onOpen(project)}
        className="flex h-full w-full flex-col rounded border border-brass/40 bg-black/5 p-5 dark:bg-white/5 text-left transition hover:border-crimson dark:hover:border-ember"
      >
        <span className="text-sm text-mist">{category}</span>
        <span className="mt-1 font-display text-xl font-bold">{title}</span>
        <span className="mt-2 flex-1">{blurb}</span>
        <span className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded bg-brass/20 px-2 py-0.5 text-xs">{tag}</span>
          ))}
        </span>
      </button>
    </li>
  )
}
