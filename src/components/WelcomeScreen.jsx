import { useState } from "react";
import { ChevronDown, Heart } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import FloatingHearts from "./FloatingHearts";
import AmbientParticles from "./AmbientParticles";

export default function WelcomeScreen({ onOpen }) {
  const reduceMotion = useReducedMotion();
  const [burst, setBurst] = useState(false);
  const titleWords = ["Tengo", "algo", "especial", "para", "vos amor mío..."];

  const openSurprise = () => {
    setBurst(true);
    window.setTimeout(onOpen, reduceMotion ? 120 : 720);
  };

  return (
    <main className="ambient-gradient relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top_left,#fff1f3_0%,#ffe3e7_42%,#ffc0cb_100%)] px-6 text-pink-950">
      <FloatingHearts />
      <AmbientParticles />
      <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-white/35 blur-3xl" />
      <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-pink-300/25 blur-3xl" />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 flex max-w-xl flex-col items-center text-center"
      >
        <motion.div
          animate={reduceMotion ? undefined : { scale: [1, 1.08, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-pink-200/70 bg-white/45 shadow-[0_20px_50px_rgba(162,15,63,0.12)] backdrop-blur-sm"
        >
          <Heart
            className="text-pink-600"
            size={34}
            fill="currentColor"
            strokeWidth={1}
          />
        </motion.div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-pink-700/70">
          Para vos
        </p>
        <h1
          className="font-romantic text-4xl leading-tight text-pink-950 sm:text-6xl"
          aria-label="Tengo algo especial para vos"
        >
          <span className="flex flex-wrap justify-center gap-x-[0.28em]">
            {titleWords.map((word, index) => (
              <motion.span
                key={word}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 18, filter: "blur(6px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  delay: 0.25 + index * 0.09,
                  duration: 0.72,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={index >= 4 ? "italic text-pink-600" : ""}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.button
          type="button"
          onClick={openSurprise}
          whileHover={reduceMotion ? undefined : { y: -3, scale: 1.025 }}
          whileTap={{ scale: 0.94 }}
          animate={
            burst
              ? {
                  scale: [1, 1.16, 1.04],
                  boxShadow: [
                    "0 14px 35px rgba(229,25,80,.28)",
                    "0 18px 55px rgba(229,25,80,.48)",
                    "0 14px 35px rgba(229,25,80,.28)",
                  ],
                }
              : undefined
          }
          className="relative mt-10 flex items-center gap-2 overflow-visible rounded-full bg-pink-600 px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_35px_rgba(229,25,80,0.28)] transition-colors hover:bg-pink-700"
        >
          Abrir mi sorpresa
          <Heart size={17} fill="currentColor" />
          <AnimatePresence>
            {burst &&
              !reduceMotion &&
              Array.from({ length: 10 }).map((_, index) => (
                <motion.span
                  key={index}
                  className="pointer-events-none absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-pink-200"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                  animate={{
                    x:
                      Math.cos((index / 10) * Math.PI * 2) *
                      (58 + (index % 3) * 12),
                    y:
                      Math.sin((index / 10) * Math.PI * 2) *
                      (58 + (index % 3) * 12),
                    opacity: 0,
                    scale: 1.4,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                />
              ))}
          </AnimatePresence>
        </motion.button>

        <button
          type="button"
          onClick={onOpen}
          className="mt-8 flex flex-col items-center gap-1 text-xs text-pink-800/60"
          aria-label="Desplazarse para abrir la sorpresa"
        >
          <span>Tocá para comenzar</span>
          <ChevronDown size={16} className="animate-bounce" />
        </button>
      </motion.div>
    </main>
  );
}
