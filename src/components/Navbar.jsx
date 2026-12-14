import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../data/content'

const linkClass = 'rounded-full px-4 py-2 hover:bg-brass/20 focus-visible:outline-2 focus-visible:outline-brass'


function NavItem({ path, label, onClick, className = '' }) {
  return (
    <NavLink
      to={path}
      end={path === '/'}
      onClick={onClick}
      className={({ isActive }) => `${linkClass} ${className} ${isActive ? 'bg-brass/25 font-semibold' : ''}`}
    >
      {label}
    </NavLink>
  )
}

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-3 z-40 px-3">
      <nav
        className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-brass/50 bg-bone/90 px-4 py-2 shadow backdrop-blur dark:bg-void/90"
        aria-label="Main"
      >
        <Link to="/" className="font-display text-base font-bold uppercase tracking-wider sm:text-lg">Bennett Tuibeo</Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ id, label, path }) => (
            <li key={id}><NavItem path={path} label={label} /></li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/60 text-lg hover:bg-brass/20"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="rounded-full border border-brass/60 px-4 py-2 text-sm md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="mx-auto mt-2 max-w-5xl space-y-1 rounded-3xl border border-brass/50 bg-bone/95 p-3 shadow backdrop-blur dark:bg-void/95 md:hidden">
          {navLinks.map(({ id, label, path }) => (
            <li key={id}>
              <NavItem path={path} label={label} onClick={() => setOpen(false)} className="block" />
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
