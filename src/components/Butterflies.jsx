import { motion, useReducedMotion } from 'framer-motion'

/* one small butterfly: two wing pairs that flap by squeezing sideways */
function Butterfly({ color, dark }) {
  return (
    <svg viewBox="-20 -18 40 36" width="100%" height="100%" aria-hidden="true">
      <motion.g
        initial={{ scaleX: 1 }}
        animate={{ scaleX: [1, 0.22, 1] }}
        transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* upper wings */}
        <path d="M0 -1 C-4 -14 -17 -17 -18 -8 C-19 -2 -9 2 0 1 Z" fill={color} stroke={dark} strokeWidth="1" strokeLinejoin="round" />
        <path d="M0 -1 C4 -14 17 -17 18 -8 C19 -2 9 2 0 1 Z" fill={color} stroke={dark} strokeWidth="1" strokeLinejoin="round" />
        {/* lower wings */}
        <path d="M0 1 C-8 3 -14 7 -11 12 C-8 16 -2 10 0 4 Z" fill={color} fillOpacity="0.85" stroke={dark} strokeWidth="1" strokeLinejoin="round" />
        <path d="M0 1 C8 3 14 7 11 12 C8 16 2 10 0 4 Z" fill={color} fillOpacity="0.85" stroke={dark} strokeWidth="1" strokeLinejoin="round" />
        {/* wing dots */}
        <circle cx="-10" cy="-7" r="1.6" fill={dark} fillOpacity="0.45" />
        <circle cx="10" cy="-7" r="1.6" fill={dark} fillOpacity="0.45" />
      </motion.g>
      {/* body and antennae stay still */}
      <ellipse cx="0" cy="0" rx="1.3" ry="6.5" fill={dark} />
      <path d="M0 -6 Q-3 -12 -6 -13 M0 -6 Q3 -12 6 -13" stroke={dark} strokeWidth="0.8" fill="none" strokeLinecap="round" />
    </svg>
  )
}

/* where each butterfly lands (percent of the title box), where it comes from, size, colours */
const FLOCK = [
  { x: 9,  y: 18, from: [-90, -60],  size: 32, c: '#d98b94', d: '#6b2430', delay: 2.0 },
  { x: 33, y: 2,  from: [-30, -110], size: 28, c: '#c9a05a', d: '#5a4020', delay: 2.6 },
  { x: 58, y: 14, from: [60, -100],  size: 34, c: '#a8414a', d: '#4a1a22', delay: 3.2 },
  { x: 86, y: 6,  from: [110, -50],  size: 30, c: '#e3a3a8', d: '#6b2430', delay: 3.8 },
  { x: 70, y: 30, from: [120, 30],   size: 32, c: '#c9a05a', d: '#5a4020', delay: 4.4 },
  { x: 36, y: 74, from: [20, 110],   size: 28, c: '#d98b94', d: '#6b2430', delay: 5.0 },
  { x: 25, y: 60, from: [-100, 70],  size: 30, c: '#a8414a', d: '#4a1a22', delay: 5.6 },
]

export default function Butterflies() {
  const reduce = useReducedMotion()

  return (
    <span className="flutter" aria-hidden="true">
      {FLOCK.map((b, i) => {
        const [fx, fy] = b.from
        const pos = { left: `${b.x}%`, top: `${b.y}%`, width: b.size, height: b.size, marginLeft: -b.size / 2, marginTop: -b.size / 2 }

        if (reduce) {
          return (
            <span key={i} className="fly" style={{ ...pos, transform: `rotate(${(i % 2 ? 1 : -1) * 18}deg)` }}>
              <svg viewBox="-20 -18 40 36" width="100%" height="100%">
                <g>
                  <path d="M0 -1 C-4 -14 -17 -17 -18 -8 C-19 -2 -9 2 0 1 Z M0 -1 C4 -14 17 -17 18 -8 C19 -2 9 2 0 1 Z" fill={b.c} stroke={b.d} strokeWidth="1" />
                </g>
                <ellipse rx="1.3" ry="6.5" fill={b.d} />
              </svg>
            </span>
          )
        }

        return (
          <motion.span
            key={i}
            className="fly"
            style={pos}
            initial={{ x: fx, y: fy, opacity: 0, rotate: 0 }}
            animate={{
              /* fly in, wobble, land, rest, then flutter away */
              x: [fx, fx * 0.45 + 14, fx * 0.12 - 8, 0, 0, 2, 0, -fx * 0.7, -fx * 1.5],
              y: [fy, fy * 0.5 - 10, fy * 0.15 + 6, 0, 0, -1, 0, fy * 0.6 - 30, fy - 90],
              opacity: [0, 1, 1, 1, 1, 1, 1, 1, 0],
              rotate: [0, 20, -14, (i % 2 ? 1 : -1) * 16, (i % 2 ? 1 : -1) * 16, (i % 2 ? 1 : -1) * 20, (i % 2 ? 1 : -1) * 16, 10, -20],
            }}
            transition={{
              duration: 11,
              times: [0, 0.14, 0.26, 0.34, 0.5, 0.56, 0.62, 0.82, 1],
              ease: 'easeInOut',
              delay: b.delay,
              repeat: Infinity,
              repeatDelay: 1 + (i % 3),
            }}
          >
            <Butterfly color={b.c} dark={b.d} />
          </motion.span>
        )
      })}
    </span>
  )
}