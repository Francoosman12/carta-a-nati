import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import WelcomeScreen from "./components/WelcomeScreen"
import LoveLetter from "./components/LoveLetter"
import PhotoPresentation from "./components/PhotoPresentation"
import FinalMessage from "./components/FinalMessage"
import MusicPlayer from "./components/MusicPlayer"

function App() {
  const [activeScreen, setActiveScreen] = useState("welcome")
  const reduceMotion = useReducedMotion()

  const goTo = (screen) => {
    setActiveScreen(screen)
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
  }

  const renderScreen = () => {
    if (activeScreen === "letter") return <LoveLetter onNext={() => goTo("photos")} />
    if (activeScreen === "photos") return <PhotoPresentation onNext={() => goTo("final")} />
    if (activeScreen === "final") return <FinalMessage onRestart={() => goTo("welcome")} />
    return <WelcomeScreen onOpen={() => goTo("letter")} />
  }

  return (
    <div className="min-h-[100svh]">
      <MusicPlayer />
      <AnimatePresence mode="wait">
        <motion.div
          key={activeScreen}
          initial={reduceMotion ? false : { opacity: 0, scale: 1.018, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={reduceMotion ? undefined : { opacity: 0, scale: 0.985, filter: "blur(6px)" }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default App
