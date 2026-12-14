import { useState, useEffect, useRef, useCallback } from 'react'
import { musicFile } from '../data/content'

const MUSIC_SRC = `${import.meta.env.BASE_URL}${musicFile}`

export default function useBackgroundMusic() {
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const audioRef = useRef(null)

  const toggle = useCallback(async () => {
    if (!audioRef.current) {
      const audio = new Audio(MUSIC_SRC)
      audio.loop = true
      audio.volume = 0.10
      audio.addEventListener('play', () => setPlaying(true))
      audio.addEventListener('pause', () => setPlaying(false))
      audioRef.current = audio
    }
    const audio = audioRef.current
    if (audio.paused) {
      try {
        await audio.play()
        setError(false)
      } catch {
        setError(true)
      }
    } else {
      audio.pause()
    }
  }, [])

  useEffect(() => () => audioRef.current?.pause(), [])

  return { playing, error, toggle }
}
