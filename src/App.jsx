import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import WebGLCanvas from './components/webgl/WebGLCanvas'
import TitleSlide from './components/TitleSlide'
import ExecutiveSummary from './components/ExecutiveSummary'
import StrategicContext from './components/StrategicContext'
import MarketLandscape from './components/MarketLandscape'
import Project1Pricing from './components/Project1Pricing'
import Project2Demand from './components/Project2Demand'
import Project3Promo from './components/Project3Promo'
import Project4GT from './components/Project4GT'
import Project5Strategy from './components/Project5Strategy'
import FinancialModel from './components/FinancialModel'
import Timeline from './components/Timeline'
import RiskAnalysis from './components/RiskAnalysis'
import './index.css'

const SLIDES = [
  { component: TitleSlide, label: 'Title' },
  { component: ExecutiveSummary, label: 'Executive Summary' },
  { component: StrategicContext, label: 'Strategic Context' },
  { component: MarketLandscape, label: 'Market Landscape' },
  { component: Project1Pricing, label: 'Project 1: Pricing' },
  { component: Project2Demand, label: 'Project 2: Demand AI' },
  { component: Project3Promo, label: 'Project 3: Promo AI' },
  { component: Project4GT, label: 'Project 4: GT Analytics' },
  { component: Project5Strategy, label: 'Project 5: Strategy AI' },
  { component: FinancialModel, label: 'Financial Model' },
  { component: Timeline, label: 'Implementation' },
  { component: RiskAnalysis, label: 'Risk & Next Steps' },
]

const slideVariants = {
  initial: { opacity: 0, y: 40, filter: 'blur(12px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -30, filter: 'blur(8px)' },
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const goNext = useCallback(() => {
    setCurrentSlide(s => Math.min(s + 1, SLIDES.length - 1))
  }, [])

  const goPrev = useCallback(() => {
    setCurrentSlide(s => Math.max(s - 1, 0))
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); goNext() }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev() }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrev])

  const SlideComponent = SLIDES[currentSlide].component

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* WebGL Animated Background */}
      <WebGLCanvas />

      {/* HTML Content Layer */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Top nav — frosted glass */}
        <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
          <div className="px-5 lg:px-8 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-masan-green flex items-center justify-center font-bold text-sm text-white shadow-lg shadow-emerald-500/20">M</div>
              <span className="text-sm font-medium text-white/40 tracking-wider uppercase">Masan Group | Strategic Initiative Memo</span>
            </div>
            <div className="flex items-center gap-1.5">
              {SLIDES.map((slide, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`transition-all duration-500 rounded-full ${
                    i === currentSlide
                      ? 'bg-gradient-to-r from-emerald-400 to-masan-green w-8 h-2 shadow-lg shadow-emerald-500/30'
                      : i < currentSlide
                        ? 'bg-emerald-500/40 w-2 h-2 hover:bg-emerald-400/60'
                        : 'bg-white/15 w-2 h-2 hover:bg-white/30'
                  }`}
                  title={slide.label}
                />
              ))}
            </div>
            <span className="text-xs text-white/25 font-mono tracking-widest">
              {String(currentSlide + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </span>
          </div>
          {/* Animated progress bar */}
          <div className="h-[1px] w-full bg-white/5">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-500/80 to-emerald-300/20"
              animate={{ width: `${((currentSlide + 1) / SLIDES.length) * 100}%` }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            />
          </div>
        </nav>

        {/* Slide content with animated transitions */}
        <main className="flex-1 overflow-y-auto" style={{ paddingTop: 48, paddingBottom: 44 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full px-5 lg:px-8 py-4"
            >
              <SlideComponent />
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom nav — frosted glass */}
        <footer className="fixed bottom-0 left-0 right-0 z-50 glass-nav">
          <div className="px-5 lg:px-8 py-2 flex items-center justify-between">
            <button
              onClick={goPrev}
              disabled={currentSlide === 0}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-white/40 hover:text-white hover:bg-white/5 disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-300"
            >
              <ChevronLeft size={16} /> Previous
            </button>
            <span className="text-xs text-white/25 font-medium tracking-wide">{SLIDES[currentSlide].label}</span>
            <button
              onClick={goNext}
              disabled={currentSlide === SLIDES.length - 1}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-white/40 hover:text-white hover:bg-white/5 disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-300"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </footer>
      </div>
    </div>
  )
}
