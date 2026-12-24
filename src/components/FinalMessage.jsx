import { Heart, RotateCcw, Sparkles } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import FloatingHearts from "./FloatingHearts"
import AmbientParticles from "./AmbientParticles"

export default function FinalMessage({ onRestart }) {
  const reduceMotion = useReducedMotion()
  const risingHearts = [10, 22, 38, 54, 68, 82, 91]

  return (
    <main className="ambient-gradient relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#ffc0cb_0%,#fe6e8a_48%,#c20e43_100%)] px-6 text-white">
      <FloatingHearts />
      <AmbientParticles />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,.28),transparent_38%)]" />

      {!reduceMotion && risingHearts.map((left, index) => (
        <motion.span
          key={left}
          className="pointer-events-none absolute bottom-[-20px] text-white/45"
          style={{ left: `${left}%` }}
          animate={{ y: [0, -window.innerHeight - 80], x: [0, index % 2 ? 18 : -18, 0], rotate: [0, 12, -8] }}
          transition={{ duration: 9 + index * 0.7, delay: index * 0.8, repeat: Infinity, ease: "linear" }}
          aria-hidden="true"
        >
          <Heart size={10 + (index % 3) * 3} fill="currentColor" strokeWidth={1} />
        </motion.span>
      ))}

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-xl text-center"
      >
        <motion.div
          animate={reduceMotion ? undefined : { rotate: [0, -4, 4, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-white/30 bg-white/15 backdrop-blur-md"
        >
          <Heart size={46} fill="currentColor" strokeWidth={1} />
        </motion.div>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-white/70"
        >
          Siempre vos
        </motion.p>

        <motion.h2
          initial={reduceMotion ? false : { opacity: 0, y: 16, filter: "blur(5px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.55, duration: 0.85 }}
          className="font-romantic text-4xl leading-tight sm:text-6xl"
        >
          Gracias por ser
          <br />
          <span className="shimmer-text italic">mi persona favorita.</span>
        </motion.h2>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.75 }}
          className="mx-auto mt-7 max-w-md text-base leading-8 text-white/85"
        >
          Que esta sorpresa sea un pequeño recordatorio de todo lo que sos para mí y de todo lo lindo que todavía nos queda por vivir.
        </motion.p>

        <motion.button
          type="button"
          onClick={onRestart}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.45, duration: 0.55 }}
          whileHover={reduceMotion ? undefined : { y: -3, scale: 1.03 }}
          whileTap={{ scale: 0.94 }}
          className="mx-auto mt-9 flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
        >
          <RotateCcw size={15} />
          Volver a empezar
          <Sparkles size={14} className="text-pink-100" />
        </motion.button>
      </motion.div>
    </main>
  )
}
