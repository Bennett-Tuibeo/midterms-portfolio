import { profile, musicCredit } from '../data/content'

export default function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-4 pb-28 pt-4 md:pt-5">
      <div className="rounded-3xl border border-brass/50 bg-bone/85 p-6 text-center text-sm text-mist backdrop-blur-sm dark:bg-void/80">
        <p>&copy; {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS.</p>
        <p className="mt-1">Fan-made theme inspired by Hollow Knight: Silksong. Not affiliated with Team Cherry.</p>
        <p className="mt-1">
          Music: <a href='https://open.spotify.com/track/5pQrKA3Rj4vlLDt6Ed2TdS?si=13c92ac57a024ff9' target="_blank" rel="noreferrer">{musicCredit.title}</a>
            by <a href='https://open.spotify.com/artist/13kMpt8IdcHcdxPLcJrgU2?si=pJL70jwnQ4-TJaQd1jnz9g' target="_blank" rel="noreferrer">{musicCredit.artist}</a>,
            from <a href='https://www.teamcherry.com.au/' target="_blank" rel="noreferrer">{musicCredit.game}</a>. All rights belong to their owners.
        </p>
      </div>
    </footer>
  )
}
