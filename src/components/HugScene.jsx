import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { content } from '../data/content'
import Figure from './Figure'

// Petals that fly out of the hug (each has its own colour, flight and spin)
const PETAL_COLORS = ['#8f2f3a', '#a8414a', '#d98b94', '#e9b8bd', '#f3e3d0']
const BURST = Array.from({ length: 26 }, (_, i) => {
  const angle = (i / 26) * Math.PI * 2 + (i % 2) * 0.15
  const dist = 110 + (i % 5) * 38
  return {
    cx: Math.cos(angle) * dist,
    cy: Math.sin(angle) * dist - 60,
    spin: (i % 2 ? 1 : -1) * (160 + (i % 4) * 60),
    size: 14 + (i % 3) * 5,
    color: PETAL_COLORS[i % PETAL_COLORS.length],
  }
})

// Slowly falling petals in the background (tie back to the lilies on page one)
const FALL = Array.from({ length: 11 }, (_, i) => ({
  left: 4 + ((i * 9.3) % 92),
  size: 11 + (i % 4) * 4,
  dur: 11 + (i % 5) * 2.4,
  delay: -((i * 1.9) % 12),
  sway: 30 + (i % 3) * 22,
  color: PETAL_COLORS[(i + 1) % 4],
}))

// Handwritten lines she says while she runs
const SAYS = ['okay... here I come', "don't you dare move"]

function Petal({ color, size }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 20 28" aria-hidden="true" style={{ display: 'block' }}>
      <path d="M10 0 C20 8 20 20 10 28 C0 20 0 8 10 0Z" fill={color} />
      <path d="M10 4 V24" stroke="rgba(0,0,0,0.16)" strokeWidth="0.8" fill="none" />
    </svg>
  )
}

// Keep track of the window size so the scene fills the whole screen
function useViewport() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return size
}

export default function HugScene() {
  const { hug } = content
  const { w, h } = useViewport()
  const [phase, setPhase] = useState('idle') // idle -> running -> hug -> note
  const [say, setSay] = useState(0)
  const reduce = useReducedMotion()
  const timers = useRef([])

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  // the hug starts by itself as soon as this page opens
  useEffect(() => {
    play()
    return () => timers.current.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // All positions are worked out from the screen size
  const figW = Math.min(Math.max(w * 0.2, 110), 260)
  const figH = figW * (200 / 120)
  const adiX = w * 0.6
  const herStartX = w * 0.08
  const herEndX = adiX - figW * 0.54
  const hugX = (herEndX + adiX + figW) / 2
  const hugY = h * 0.92 - figH * 0.6 // roughly the hug height on screen

  function play() {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setPhase('idle')
    setSay(0)
    later(() => setPhase('running'), 1000)
    later(() => setSay(1), 2000)
    later(() => setPhase('hug'), 1000 + 2100)
    later(() => setPhase('note'), 1000 + 3500)
  }
  const reset = play

  const hugged = phase === 'hug' || phase === 'note'
  const herMode = phase === 'running' ? 'run' : hugged ? 'hug' : 'idle'
  const himMode = hugged ? 'hug' : 'idle'

  return (
    <motion.section
      className="scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="sun" />
      <div className="floor-edge" />
      <div className="floor" />

      {/* squash-and-stretch when they collide */}
      <motion.div
        className="layer"
        style={{ originX: hugX / w, originY: 0.92 }}
        animate={
          phase === 'hug'
            ? { scaleX: [1, 1.2, 1.07, 1.1], scaleY: [1, 1.02, 1.12, 1.1] }
            : { scaleX: 1, scaleY: 1 }
        }
        transition={{ duration: 1.1, ease: 'easeOut' }}
      >
        {/* Adi just waits for her */}
        <div className="actor" style={{ left: adiX, width: figW }}>
          <div className="shadow" />
          <Figure variant="him" mode={himMode} />
        </div>

        {/* Tanisha runs across the whole screen */}
        <motion.div
          className="actor"
          style={{ left: 0, width: figW }}
          animate={{ x: phase === 'idle' ? herStartX : herEndX }}
          transition={
            phase === 'idle' ? { duration: 0.6 } : { duration: 1.9, ease: 'easeIn' }
          }
        >
          <div className="shadow" />
          <AnimatePresence mode="wait">
            {(phase === 'idle' || phase === 'running') && (
              <motion.div
                key={say}
                className="say"
                initial={{ opacity: 0, y: 8, rotate: -6 }}
                animate={{ opacity: 1, y: 0, rotate: -3 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
              >
                {SAYS[say]}
              </motion.div>
            )}
          </AnimatePresence>
          {phase === 'running' &&
            [0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="dust"
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                animate={{ opacity: [0, 0.5, 0], x: -figW * 0.35, y: -8, scale: 1.4 }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.17 }}
              />
            ))}
          <motion.div
            animate={{ y: hugged ? -figH * 0.06 : 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <Figure variant="her" mode={herMode} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* lights dim around them */}
      <motion.div
        className="dim"
        style={{ background: `radial-gradient(circle at ${hugX}px ${hugY}px, rgba(255, 236, 200, 0) 6%, rgba(45, 14, 28, 0.72) 72%)` }}
        initial={{ opacity: 0 }}
        animate={{ opacity: hugged ? 1 : 0 }}
        transition={{ duration: 0.9 }}
      />

      {/* slowly falling petals */}
      {!reduce && (
        <div className="petals">
          {FALL.map((f, i) => (
            <motion.span
              key={i}
              style={{ left: `${f.left}%` }}
              initial={{ y: -60, x: 0, rotate: 0 }}
              animate={{ y: h + 60, x: [0, f.sway, -f.sway, 0], rotate: [0, 160, 320, 480] }}
              transition={{ duration: f.dur, repeat: Infinity, ease: 'linear', delay: f.delay }}
            >
              <Petal color={f.color} size={f.size} />
            </motion.span>
          ))}
        </div>
      )}

      {/* petals burst out when they meet */}
      {hugged && (
        <div className="burst" style={{ left: hugX, top: hugY }}>
          {BURST.map((b, i) => (
            <motion.span
              key={i}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
              animate={{
                x: [0, b.cx, b.cx * 1.15],
                y: [0, b.cy, b.cy + 170],
                opacity: [1, 1, 0],
                scale: [0.4, 1, 1],
                rotate: [0, b.spin * 0.5, b.spin],
              }}
              transition={{ duration: 2.6, ease: 'easeOut', times: [0, 0.45, 1] }}
            >
              <Petal color={b.color} size={b.size} />
            </motion.span>
          ))}
        </div>
      )}

      {/* the polaroid pops out of the hug */}
      <AnimatePresence>
        {phase === 'note' && (
          <motion.div
            className="reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.figure
              className="polaroid"
              initial={{ x: hugX - w / 2, y: hugY - h / 2, scale: 0.12, rotate: -30, opacity: 0 }}
              animate={{ x: 0, y: 0, scale: 1, rotate: -3, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 70, damping: 12 }}
            >
              <img
                src={hug.photo}
                alt={hug.photoAlt}
                onError={(e) => {
                  // photo not found under that name? try the usual alternatives
                  const tries = ['/us.jpg', '/us.jpeg', '/us.png', '/us.webp', '/us.JPG', '/us.PNG']
                  const i = Number(e.currentTarget.dataset.try || 0)
                  if (i < tries.length) {
                    e.currentTarget.dataset.try = i + 1
                    e.currentTarget.src = tries[i]
                  }
                }}
              />
              <figcaption className="note-hand">
                {hug.note.map((line, i) => (
                  <span key={i} style={{ display: 'block' }}>
                    {i === hug.note.length - 1 ? <strong>{line}</strong> : line}
                  </span>
                ))}
              </figcaption>
            </motion.figure>

            <motion.p
              className="note-greeting"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
            >
              {hug.greeting}
            </motion.p>

            <motion.button
              className="btn btn-ghost"
              onClick={reset}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
            >
              {hug.buttonAgain}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}