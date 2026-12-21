import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { content } from '../data/content'
import Figure from './Figure'

// Paper hearts that fly out of the hug
const BURST = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2
  const dist = 90 + (i % 4) * 30
  return {
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 50,
    rotate: ((i * 47) % 90) - 45,
    size: 16 + (i % 3) * 7,
    color: i % 3 === 0 ? '#a3392f' : i % 3 === 1 ? '#f3d9a0' : '#d98b78',
  }
})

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
  const timers = useRef([])

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  // The whole sequence plays by itself: Adi waves, she runs, they hug, the photo pops out
  const play = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setPhase('idle')
    later(() => setPhase('running'), 1400)
    later(() => setPhase('hug'), 1400 + 2100)
    later(() => setPhase('note'), 1400 + 3500)
  }

  useEffect(() => {
    play()
    return () => timers.current.forEach(clearTimeout)
  }, [])

  // All positions are worked out from the screen size
  const figW = Math.min(Math.max(w * 0.2, 110), 260)
  const figH = figW * (200 / 120)
  const adiX = w * 0.6
  const herStartX = w * 0.08
  const herEndX = adiX - figW * 0.54
  const hugX = (herEndX + adiX + figW) / 2
  const hugY = h * 0.92 - figH * 0.6 // roughly the hug height on screen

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
      <div className="floor" />

      {/* squash-and-stretch when they collide */}
      <motion.div
        className="layer"
        style={{ originX: hugX / w, originY: 0.92 }}
        animate={
          phase === 'hug'
            ? { scaleX: [1, 1.1, 0.98, 1], scaleY: [1, 0.9, 1.03, 1] }
            : { scaleX: 1, scaleY: 1 }
        }
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        {/* Adi waits and waves */}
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

      {/* hearts burst out when they meet */}
      {hugged && (
        <div className="burst" style={{ left: hugX, top: hugY }}>
          {BURST.map((b, i) => (
            <motion.span
              key={i}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0.3 }}
              animate={{ x: b.x, y: b.y, opacity: 0, scale: 1, rotate: b.rotate }}
              transition={{ duration: 1.6, ease: 'easeOut' }}
            >
              <Heart size={b.size} color={b.color} fill={b.color} />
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
              <img src={hug.photo} alt={hug.photoAlt} />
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
              onClick={play}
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