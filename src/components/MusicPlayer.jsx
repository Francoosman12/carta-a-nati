import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(true)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const handleError = () => setAvailable(false)
    audio.addEventListener("error", handleError)
    return () => audio.removeEventListener("error", handleError)
  }, [])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!available || !audio) return

    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }

    try {
      await audio.play()
      setPlaying(true)
    } catch {
      setAvailable(false)
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/audio/cancion.mp3" loop preload="none" />
      {available && (
        <button
          type="button"
          onClick={toggleMusic}
          className="fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-pink-200/80 bg-white/80 text-pink-600 shadow-[0_8px_30px_rgba(193,14,67,0.12)] backdrop-blur-md transition hover:scale-105 sm:right-6 sm:top-6"
          aria-label={playing ? "Pausar música" : "Reproducir música"}
          title={playing ? "Pausar música" : "Reproducir música"}
        >
          {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
        </button>
      )}
    </>
  )
}
