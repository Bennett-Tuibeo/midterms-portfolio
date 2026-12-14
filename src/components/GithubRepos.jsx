import { useState, useEffect } from 'react'
import { profile } from '../data/content'

export default function GithubRepos() {
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${profile.github}/repos?sort=updated&per_page=6`,
          { signal: controller.signal },
        )
        if (!res.ok) throw new Error(`GitHub responded with ${res.status}`)
        setRepos(await res.json())
        setStatus('ready')
      } catch (err) {
        if (err.name !== 'AbortError') setStatus('error')
      }
    }
    load()
    return () => controller.abort()
  }, [])

  return (
    <div className="mt-16">
      <h3 className="font-display text-2xl font-bold">Latest on GitHub</h3>
      {status === 'loading' && <p className="mt-4 text-mist">Loading repositories...</p>}
      {status === 'error' && (
        <p className="mt-4 text-crimson dark:text-ember" role="alert">
          Couldn't load repositories.
        </p>
      )}
      {status === 'ready' && repos.length === 0 && <p className="mt-4 text-mist">No public repositories yet.</p>}
      {status === 'ready' && (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map(({ id, name, description, html_url, language }) => (
            <li key={id} className="rounded border border-brass/40 p-4">
              <a href={html_url} target="_blank" rel="noreferrer" className="font-semibold hover:underline">{name}</a>
              <p className="mt-1 text-sm text-mist">{description ?? 'No description'}</p>
              {language && <p className="mt-2 text-xs">{language}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
