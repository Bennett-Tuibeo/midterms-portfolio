import { useState } from 'react'
import { profileImage } from '../data/content'

const src = `${import.meta.env.BASE_URL}${profileImage}`

const rivets = [
  { id: 'left', position: 'left-0.5 top-1/2' },
  { id: 'right', position: 'right-0.5 top-1/2' },
  { id: 'bottom-left', position: 'bottom-0.5 left-1/4' },
  { id: 'bottom-right', position: 'bottom-0.5 right-1/4' },
]

export default function PhotoFrame() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative mx-auto aspect-[3/4] w-48 rounded-t-[6rem] rounded-b-2xl border-2 border-brass bg-bone/70 p-2 shadow-lg dark:bg-void/70 md:w-64 md:rounded-t-[8rem]">
      <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border border-ink/30 bg-brass" />
        <div className="h-full w-full overflow-hidden rounded-t-[5.4rem] rounded-b-lg border border-brass/60 md:rounded-t-[7.4rem]">
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-brass/10 p-4 text-center text-sm text-mist">
            <span>Your photo here</span>
            <span className="text-xs">public/images/profile.jpg</span>
          </div>
        ) : (
          <img src={src} alt="Portrait of Bennett Tuibeo" onError={() => setFailed(true)} className="h-full w-full object-cover" />
        )}
      </div>

      {rivets.map(({ id, position }) => (
        <span key={id} className={`absolute h-1.5 w-1.5 rounded-full bg-brass ${position}`} />
      ))}
    </div>
  )
}
