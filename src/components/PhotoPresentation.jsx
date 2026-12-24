import { useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, Heart, Sparkles, X } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { photos } from "../data/photos"

export default function PhotoPresentation({ onNext }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [spark, setSpark] = useState(false)
  const [parallax, setParallax] = useState({ x: 0, y: 0 })
  const reduceMotion = useReducedMotion()
  const activePhoto = photos[activeIndex]

  const setPhoto = (nextIndex) => {
    setActiveIndex(nextIndex)
    setSpark(true)
    window.setTimeout(() => setSpark(false), 700)
  }

  const goPrevious = () => setPhoto((activeIndex - 1 + photos.length) % photos.length)
  const goNext = () => setPhoto((activeIndex + 1) % photos.length)
  const visibleDots = photos.map((_, index) => index).filter((index) => {
    if (photos.length <= 7) return true
    return index >= Math.max(0, activeIndex - 3) && index <= Math.min(photos.length - 1, activeIndex + 3)
  })

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft") setPhoto((activeIndex - 1 + photos.length) % photos.length)
      if (event.key === "ArrowRight") setPhoto((activeIndex + 1) % photos.length)
      if (event.key === "Escape") setZoomed(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeIndex])

  const handlePointerMove = (event) => {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    setParallax({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 8,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 8,
    })
  }

  return (
    <main className="relative min-h-[100svh] overflow-y-auto bg-[#fff8f9] px-3 py-6 sm:px-8 sm:py-14">
      <div className="mx-auto flex min-h-[calc(100svh-3rem)] w-full max-w-5xl flex-col justify-center sm:min-h-[calc(100svh-7rem)]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-5 text-center sm:mb-7"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-pink-600/70">Nuestra historia</p>
          <h2 className="font-romantic text-2xl text-pink-950 sm:text-5xl">Unos recuerdos tuyos y míos</h2>
        </motion.header>

        <section className="relative" aria-label="Presentación de fotografías">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhoto.src}
              initial={reduceMotion ? false : { opacity: 0, x: 42, scale: 0.94, rotate: 2.5 }}
              animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -38, scale: 0.94, rotate: -2.5 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-4 md:grid-cols-[1.25fr_0.75fr] md:gap-6"
            >
              <div
                className="relative mx-auto w-full max-w-2xl"
                onPointerMove={handlePointerMove}
                onPointerLeave={() => setParallax({ x: 0, y: 0 })}
              >
                <div className="absolute -bottom-3 -left-3 h-full w-full rotate-[-2deg] rounded-[1.75rem] bg-pink-100" />
                <motion.button
                  type="button"
                  onClick={() => setZoomed(true)}
                  animate={{ x: parallax.x, y: parallax.y }}
                  transition={{ type: "spring", stiffness: 180, damping: 24 }}
                  className="polaroid relative aspect-[4/3] w-full touch-manipulation overflow-hidden rounded-[1.25rem] border-[7px] border-white bg-pink-100 shadow-[0_20px_55px_rgba(138,17,61,0.16)] sm:rounded-[1.75rem] sm:border-[10px]"
                  style={{ "--photo-rotation": activeIndex % 2 ? "1deg" : "-1deg" }}
                  aria-label={`Ampliar ${activePhoto.title}`}
                >
                  <motion.img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    className="h-full w-full object-cover"
                    loading="eager"
                    whileTap={reduceMotion ? undefined : { scale: 1.035 }}
                  />
                  <span className="absolute bottom-3 right-4 flex items-center gap-1 rounded-full bg-white/80 px-3 py-1.5 text-[10px] font-semibold text-pink-700 backdrop-blur-md">
                    <Sparkles size={11} /> tocar
                  </span>
                </motion.button>
              </div>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.28, duration: 0.55 }}
                className="px-2 text-center md:text-left"
              >
                <Heart size={18} className="mx-auto mb-4 text-pink-500 md:mx-0" fill="currentColor" />
                <p className="font-romantic text-xl leading-relaxed text-pink-950 sm:text-3xl">
                  Un recuerdo que guardo con amor.
                </p>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence>
            {spark && !reduceMotion && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute right-[18%] top-[12%]"
              >
                {Array.from({ length: 7 }).map((_, index) => (
                  <motion.span
                    key={index}
                    className="absolute text-pink-400"
                    initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                    animate={{
                      x: Math.cos((index / 7) * Math.PI * 2) * 44,
                      y: Math.sin((index / 7) * Math.PI * 2) * 44,
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                  >
                    {index % 2 ? <Sparkles size={12} /> : <Heart size={10} fill="currentColor" />}
                  </motion.span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <div className="mt-6 flex items-center justify-center gap-4">
          <motion.button type="button" onClick={goPrevious} whileTap={{ scale: 0.88 }} whileHover={{ y: -2 }} className="flex h-11 w-11 items-center justify-center rounded-full border border-pink-200 bg-white text-pink-700 shadow-sm transition hover:border-pink-300" aria-label="Fotografía anterior">
            <ArrowLeft size={18} />
          </motion.button>

          <div className="flex h-3 items-center gap-2" aria-label={`Fotografía ${activeIndex + 1} de ${photos.length}`}>
            {visibleDots.map((index) => (
              <motion.button
                key={photos[index].src}
                type="button"
                onClick={() => setPhoto(index)}
                animate={{ width: index === activeIndex ? 32 : 8, backgroundColor: index === activeIndex ? "#f83b65" : "#ffc0cb" }}
                transition={{ duration: 0.35 }}
                className="h-2 rounded-full"
                aria-label={`Ir a la fotografía ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
              />
            ))}
          </div>

          {activeIndex === photos.length - 1 ? (
            <motion.button type="button" onClick={onNext} whileTap={{ scale: 0.94 }} whileHover={{ y: -2 }} className="flex h-11 items-center gap-2 rounded-full bg-pink-600 px-5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(229,25,80,0.2)]" aria-label="Ir al mensaje final">
              Final <ArrowRight size={16} />
            </motion.button>
          ) : (
            <motion.button type="button" onClick={goNext} whileTap={{ scale: 0.88 }} whileHover={{ y: -2 }} className="flex h-11 w-11 items-center justify-center rounded-full border border-pink-200 bg-white text-pink-700 shadow-sm transition hover:border-pink-300" aria-label="Siguiente fotografía">
              <ArrowRight size={18} />
            </motion.button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {zoomed && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Fotografía ampliada"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-pink-950/75 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={reduceMotion ? false : { scale: 0.88, rotate: -2, y: 20 }}
              animate={{ scale: 1, rotate: 0, y: 0 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-3xl rounded-[1.5rem] border-[10px] border-white bg-white p-1 shadow-2xl"
            >
              <button type="button" onClick={() => setZoomed(false)} className="absolute -right-3 -top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-pink-700 shadow-lg" aria-label="Cerrar fotografía ampliada">
                <X size={18} />
              </button>
              <img src={activePhoto.src} alt={activePhoto.alt} className="max-h-[78svh] w-full rounded-xl object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
