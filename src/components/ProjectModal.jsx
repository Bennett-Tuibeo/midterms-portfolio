import { useEffect, useRef } from 'react'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const { title, details, tags } = project
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-void/80 p-5" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded border border-brass bg-bone p-6 dark:bg-void"
      >
        <h3 className="font-display text-3xl font-bold">{title}</h3>
        <p className="mt-3 leading-relaxed">{details}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded bg-brass/20 px-2 py-0.5 text-xs">{tag}</li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <button ref={closeRef} onClick={onClose} className="ml-auto rounded px-4 py-2 underline">Close</button>
        </div>
      </div>
    </div>
  )
}
