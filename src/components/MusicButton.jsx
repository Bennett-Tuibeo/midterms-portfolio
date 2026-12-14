export default function MusicButton({ playing, error, onToggle }) {
  const label = error ? 'Music file not found' : playing ? 'Pause music' : 'Play music'
  return (
    <button
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={label}
      title={label}
      className={`fixed bottom-[4.75rem] right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border shadow backdrop-blur ${
        playing
          ? 'border-crimson bg-crimson text-bone dark:border-ember dark:bg-ember dark:text-void'
          : 'border-brass bg-bone/90 dark:bg-void/90'
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9H4z" strokeLinejoin="round" />
        {playing ? (
          <>
            <path d="M16 9a4 4 0 0 1 0 6" fill="none" />
            <path d="M18.5 6.5a8 8 0 0 1 0 11" fill="none" />
          </>
        ) : (
          <path d="M16 9l5 6M21 9l-5 6" fill="none" />
        )}
      </svg>
    </button>
  )
}
