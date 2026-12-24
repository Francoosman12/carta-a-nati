import { motion, useReducedMotion } from "motion/react"

const particles = [
  { left: "12%", top: "24%", delay: 0 },
  { left: "24%", top: "68%", delay: 1.1 },
  { left: "38%", top: "14%", delay: 2.4 },
  { left: "68%", top: "21%", delay: 0.6 },
  { left: "82%", top: "73%", delay: 3.2 },
  { left: "92%", top: "38%", delay: 1.8 },
  { left: "55%", top: "88%", delay: 2.8 },
]

export default function AmbientParticles() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className="light-spark"
          style={{ left: particle.left, top: particle.top }}
          animate={reduceMotion ? undefined : {
            x: [0, index % 2 ? 12 : -12, 0],
            y: [0, -18, 0],
            opacity: [0.12, 0.75, 0.12],
          }}
          transition={{ duration: 5 + index * 0.35, delay: particle.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  )
}
