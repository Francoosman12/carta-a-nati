import { Heart } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

const hearts = [
  { left: "8%", top: "18%", size: 14, delay: 0, duration: 8 },
  { left: "20%", top: "72%", size: 10, delay: 1.2, duration: 10 },
  { left: "78%", top: "16%", size: 12, delay: 2, duration: 9 },
  { left: "88%", top: "64%", size: 16, delay: 0.5, duration: 11 },
  { left: "62%", top: "82%", size: 9, delay: 3, duration: 8 },
  { left: "42%", top: "10%", size: 8, delay: 1.8, duration: 12 },
]

export default function FloatingHearts({ className = "" }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {hearts.map((heart, index) => (
        <motion.span
          key={index}
          className="absolute text-pink-300/60"
          style={{ left: heart.left, top: heart.top }}
          animate={reduceMotion ? undefined : { y: [0, -18, 0], x: [0, 5, 0], opacity: [0.35, 0.8, 0.35] }}
          transition={{ delay: heart.delay, duration: heart.duration, repeat: Infinity, ease: "easeInOut" }}
        >
          <Heart size={heart.size} fill="currentColor" strokeWidth={1} />
        </motion.span>
      ))}
    </div>
  )
}
