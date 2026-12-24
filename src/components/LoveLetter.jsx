import { useState } from "react"
import { Heart, ArrowRight } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { letter } from "../data/letter"

export default function LoveLetter({ onNext }) {
  const reduceMotion = useReducedMotion()
  const [opened, setOpened] = useState(false)

  const openEnvelope = () => setOpened(true)

  return (
    <main className="relative flex min-h-[100svh] items-start justify-center overflow-y-auto bg-[radial-gradient(circle_at_top,#fff_0%,#fff1f3_55%,#ffe3e7_100%)] px-3 py-6 sm:items-center sm:px-4 sm:py-14">
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
        className={`relative w-full max-w-2xl perspective-stage ${opened ? "envelope-open" : ""}`}
      >
        {!opened && (
          <button
            type="button"
            onClick={openEnvelope}
            className="relative mx-auto flex h-[210px] w-full max-w-[360px] items-end justify-center outline-none sm:h-[235px]"
            aria-label="Abrir el sobre"
          >
            <motion.div
              className="envelope-3d absolute inset-x-0 bottom-0 h-[190px] rounded-b-lg border border-pink-200 bg-[#fffafa] shadow-[0_24px_55px_rgba(138,17,61,.14)] sm:h-[210px]"
              whileHover={reduceMotion ? undefined : { y: -5, rotateZ: -0.5 }}
              whileTap={{ scale: 0.985 }}
            >
              <div className="absolute bottom-0 left-0 h-full w-full overflow-hidden rounded-b-lg">
                <div className="absolute bottom-0 left-0 h-[138px] w-[58%] origin-bottom-left rotate-[36deg] border-r border-pink-100 bg-pink-50/70" />
                <div className="absolute bottom-0 right-0 h-[138px] w-[58%] origin-bottom-right -rotate-[36deg] border-l border-pink-100 bg-pink-50/70" />
              </div>
              <div className="envelope-flap absolute left-0 top-0 h-[115px] w-full origin-top rounded-t-lg border-b border-pink-200 bg-[linear-gradient(150deg,#fff8f9,#ffe3e7)] [clip-path:polygon(0_0,100%_0,50%_100%)] sm:h-[128px]" />
              <span className="absolute left-1/2 top-[58%] z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-pink-200 bg-white text-pink-500 shadow-md">
                <Heart size={20} fill="currentColor" />
              </span>
            </motion.div>
            <span className="absolute -bottom-8 text-xs font-medium text-pink-700/60">Tocá el sobre para abrirlo</span>
          </button>
        )}

        {opened && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative pt-1"
          >
            <motion.div
              className="envelope-3d mx-auto mb-[-46px] h-28 w-[280px] rounded-t-[999px] border border-pink-200 bg-[linear-gradient(150deg,#fff8f9,#ffe3e7)] shadow-lg sm:mb-[-54px] sm:w-[330px]"
              animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="envelope-flap absolute inset-x-0 top-0 h-full rounded-t-[999px] bg-pink-100/40" />
            </motion.div>

            <motion.article
              initial={reduceMotion ? false : { opacity: 0, y: 110, scale: 0.94, rotateX: -6 }}
              animate={{ opacity: 1, y: -18, scale: 1, rotateX: 0 }}
              transition={{ delay: 0.15, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="letter-emerge relative z-10 min-h-[520px] border border-pink-200/70 bg-[linear-gradient(135deg,rgba(255,255,255,.98),rgba(255,241,243,.96))] px-7 py-9 shadow-[0_28px_80px_rgba(138,17,61,.14)] sm:min-h-[590px] sm:px-12 sm:py-12"
            >
              <div className="absolute left-0 top-0 h-12 w-12 border-l border-t border-pink-300/50" />
              <div className="absolute bottom-0 right-0 h-12 w-12 border-b border-r border-pink-300/50" />
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px flex-1 bg-pink-200" />
                <motion.span animate={reduceMotion ? undefined : { scale: [1, 1.15, 1] }} transition={{ duration: 2.4, repeat: Infinity }}>
                  <Heart size={16} className="text-pink-500" fill="currentColor" />
                </motion.span>
                <span className="h-px flex-1 bg-pink-200" />
              </div>
              <p className="font-romantic text-xl italic text-pink-700">{letter.greeting}</p>
              <div className="paper-lines mt-5 space-y-4 text-[15px] leading-8 text-pink-950/75 sm:text-[17px]">
                {letter.paragraphs.map((paragraph, index) => (
                  <motion.p
                    key={paragraph}
                    initial={reduceMotion ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ delay: 1.15 + index * 0.42, duration: 0.75 }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.55, duration: 0.7 }}
                className="mt-7"
              >
                <p className="font-romantic text-lg italic text-pink-800">{letter.closing}</p>
                <p className="mt-3 text-sm text-pink-950/55">{letter.signature}</p>
              </motion.div>
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.15, duration: 0.65 }}
                className="mt-8 flex justify-center"
              >
                <motion.button
                  type="button"
                  onClick={onNext}
                  whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  className="group flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-5 py-3 text-sm font-semibold text-pink-700 shadow-[0_10px_25px_rgba(138,17,61,.08)] transition hover:border-pink-300 hover:bg-white"
                >
                  Ver nuestros recuerdos
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </motion.button>
              </motion.div>
            </motion.article>
          </motion.div>
        )}
      </motion.section>
    </main>
  )
}
