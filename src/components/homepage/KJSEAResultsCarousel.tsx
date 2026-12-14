'use client'

import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

const RESULTS = [
  { src: '/images/kjsea-2026/WhatsApp%20Image%202026-12-14%20at%209.30.29%20PM.jpeg', alt: '2026 KJSEA learner result sheet, showing subject performance and pathway scores' },
  { src: '/images/kjsea-2026/WhatsApp%20Image%202026-12-14%20at%209.31.43%20PM.jpeg', alt: '2026 KJSEA learner result sheet, showing subject performance and pathway scores' },
  { src: '/images/kjsea-2026/WhatsApp%20Image%202026-12-14%20at%209.35.07%20PM.jpeg', alt: '2026 KJSEA learner result sheet, showing subject performance and pathway scores' },
  { src: '/images/kjsea-2026/WhatsApp%20Image%202026-12-14%20at%209.35.37%20PM.jpeg', alt: '2026 KJSEA learner result sheet, showing subject performance and pathway scores' },
  { src: '/images/kjsea-2026/WhatsApp%20Image%202026-12-14%20at%209.36.31%20PM.jpeg', alt: '2026 KJSEA learner result sheet, showing subject performance and pathway scores' },
]

export function KJSEAResultsCarousel() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)

  const moveTo = useCallback((next: number) => {
    setDirection(next >= active ? 1 : -1)
    setActive(next)
  }, [active])

  useEffect(() => {
    if (paused || !isInView) return
    const timer = window.setTimeout(() => {
      const candidate = active + direction
      if (candidate >= RESULTS.length || candidate < 0) {
        const reversed = -direction
        setDirection(reversed)
        setActive(active + reversed)
      } else {
        setActive(candidate)
      }
    }, 5200)
    return () => window.clearTimeout(timer)
  }, [active, direction, isInView, paused, reduceMotion])

  const previous = () => moveTo((active - 1 + RESULTS.length) % RESULTS.length)
  const next = () => moveTo((active + 1) % RESULTS.length)

  return (
    <section
      id="kjsea-results"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8FAFC] py-16 md:py-24"
    >
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-peak-green/[0.045] blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-peak-blue/[0.04] blur-3xl" />
      <div className="landing-container relative z-10">
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <span className="peak-label peak-label-green mb-4 block">2026 KJSEA · REAL LEARNER OUTCOMES</span>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Progress you can <span className="text-peak-green">see.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            A closer look at our learners’ 2026 KJSEA subject performance and pathway results.
            Consistent preparation, guided practice and focused support matter.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute inset-5 rounded-[2rem] bg-slate-900/[0.07] blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-[0_24px_70px_-34px_rgba(15,23,42,0.32)] sm:p-5">
              <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden rounded-xl bg-slate-50 sm:min-h-[560px]">
                <AnimatePresence initial={false} mode="wait" custom={direction}>
                  <motion.div
                    key={RESULTS[active].src}
                    custom={direction}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * 42, scale: 0.985 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -34, scale: 0.99 }}
                    transition={{ duration: reduceMotion ? 0.15 : 0.72, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 flex items-center justify-center p-2 sm:p-4"
                  >
                    <Image
                      src={RESULTS[active].src}
                      alt={RESULTS[active].alt}
                      width={900}
                      height={1200}
                      priority={active === 0}
                      className="h-full w-full object-contain"
                      sizes="(max-width: 1024px) 90vw, 540px"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute bottom-3 right-3 z-10 rounded-full border border-slate-200/80 bg-white/90 px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-slate-500 shadow-sm backdrop-blur">
                  {String(active + 1).padStart(2, '0')} / {String(RESULTS.length).padStart(2, '0')}
                </div>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button type="button" onClick={previous} aria-label="Previous KJSEA result" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-peak-green hover:text-peak-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-peak-green">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <div className="flex items-center gap-2" aria-label="Choose a result">
                {RESULTS.map((result, index) => (
                  <button key={result.src} type="button" onClick={() => moveTo(index)} aria-label={`Show result ${index + 1}`} aria-current={active === index ? 'true' : undefined} className={`h-1.5 rounded-full transition-all duration-300 ${active === index ? 'w-7 bg-peak-green' : 'w-1.5 bg-slate-300 hover:bg-slate-400'}`} />
                ))}
              </div>
              <button type="button" onClick={next} aria-label="Next KJSEA result" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-peak-green hover:text-peak-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-peak-green">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
            <div className="mt-3 flex items-center justify-center gap-3">
              <p className="text-[11px] text-slate-400">Auto-advances every 5 seconds</p>
              <button type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-600 transition hover:border-peak-green hover:text-peak-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-peak-green">
                {paused ? 'Resume' : 'Pause'}
              </button>
            </div>
          </div>
          <div className="mx-auto max-w-sm text-center lg:text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-peak-green/15 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-peak-green shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-peak-green" />KJSEA 2026
            </div>
            <h3 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">Every subject tells part of the story.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              These original result records offer a glimpse of performance across English,
              Kiswahili, Mathematics, Integrated Science and the wider learning areas.
            </p>
            <div className="mt-7 border-t border-slate-200 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Our focus</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">Strong foundations. Regular feedback. Purposeful preparation.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
