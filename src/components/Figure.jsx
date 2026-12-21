import { motion } from 'framer-motion'

const INK = '#2a1f1a'
const outline = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' }

// An arm that pivots at the shoulder (jx = shoulder x).
// The invisible rect keeps the bounding box centred on the shoulder.
function Arm({ jx, animate, skin, sleeve, band }) {
  return (
    <motion.g initial={{ rotate: 0 }} animate={animate}>
      <rect x={jx - 6} y="92" width="12" height="46" rx="6" fill={skin} {...outline} />
      <rect x={jx - 6} y="92" width="12" height="18" rx="6" fill={sleeve} {...outline} />
      {band && <rect x={jx - 6} y="124" width="12" height="6" fill="#1a1615" stroke={INK} strokeWidth="1.5" />}
      <rect x={jx - 6} y="58" width="12" height="1" opacity="0" />
    </motion.g>
  )
}

// A leg that pivots at the hip.
function Leg({ jx, animate, color, shoe }) {
  return (
    <motion.g initial={{ rotate: 0 }} animate={animate}>
      <rect x={jx - 8} y="138" width="16" height="42" rx="8" fill={color} {...outline} />
      <ellipse cx={jx} cy="184" rx="12" ry="7" fill={shoe} {...outline} />
      <rect x={jx - 8} y="89" width="16" height="1" opacity="0" />
    </motion.g>
  )
}

const loop = (a, b, duration) => ({
  rotate: [a, b],
  transition: { duration, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
})
const hold = (rotate) => ({ rotate, transition: { duration: 0.3, ease: 'easeOut' } })

// variant: 'her' | 'him'.  mode: 'idle' | 'run' | 'hug'
export default function Figure({ variant, mode }) {
  const her = variant === 'her'
  const dir = her ? 1 : -1 // her faces right, him faces left
  const run = mode === 'run'
  const hug = mode === 'hug'

  const skin = '#d9a06f'
  const hair = '#1f1815'
  const tee = '#322d2c'
  const pants = her ? '#41536e' : '#2b2f36'
  const shoe = '#f3ead8'
  const iris = '#3a2418'

  const armBack = hug
    ? hold(-98 * dir)
    : run
      ? loop(45 * dir, -45 * dir, 0.2)
      : her
        ? hold(0)
        : loop(135, 165, 0.35) // Adi waves at her
  const armFront = hug ? hold(-112 * dir) : run ? loop(-45 * dir, 45 * dir, 0.2) : hold(0)

  const legA = hug ? loop(-10, 14, 0.5) : run ? loop(-38, 38, 0.2) : hold(0)
  const legB = hug ? loop(14, -10, 0.5) : run ? loop(38, -38, 0.2) : hold(0)

  const gaze = 3 * dir
  const bw = her ? 38 : 44

  return (
    <motion.svg
      viewBox="0 0 120 200"
      className="figure"
      aria-hidden="true"
      style={{ overflow: 'visible', originX: 0.5, originY: 1 }}
      animate={
        run
          ? {
              rotate: 9 * dir,
              y: [0, -7],
              transition: {
                rotate: { duration: 0.2 },
                y: { duration: 0.2, repeat: Infinity, repeatType: 'reverse', ease: 'easeOut' },
              },
            }
          : { rotate: 0, y: 0, transition: { duration: 0.25 } }
      }
    >
      {/* long wavy hair behind her head, swings while she runs */}
      {her && (
        <motion.g initial={{ rotate: 0 }} animate={run ? loop(-4, 5, 0.2) : hold(0)}>
          <path d="M27 52 C18 6 102 6 93 52 L100 122 Q88 132 76 124 Q60 134 44 124 Q30 132 20 122 Z" fill={hair} {...outline} />
          <rect x="50" y="-54" width="20" height="1" opacity="0" />
        </motion.g>
      )}

      <Arm jx={her ? 82 : 36} animate={armBack} skin={skin} sleeve={tee} />

      <Leg jx={51} animate={legA} color={pants} shoe={shoe} />
      <Leg jx={69} animate={legB} color={pants} shoe={shoe} />

      {/* body: black tee over trousers */}
      <rect x={60 - bw / 2 + 2} y="124" width={bw - 4} height="30" rx="9" fill={pants} {...outline} />
      <rect x={60 - bw / 2} y="84" width={bw} height="54" rx="16" fill={tee} {...outline} />

      <Arm jx={her ? 38 : 84} animate={armFront} skin={skin} sleeve={tee} band={her} />

      {/* head */}
      <circle cx="60" cy="52" r="30" fill={skin} {...outline} />
      <ellipse cx="30" cy="56" rx="4" ry="6" fill={skin} {...outline} />
      <ellipse cx="90" cy="56" rx="4" ry="6" fill={skin} {...outline} />

      {/* hair in front */}
      {her ? (
        <path d="M29 58 C22 4 98 4 91 58 C86 40 76 30 64 28 C60 40 44 48 29 58 Z" fill={hair} {...outline} />
      ) : (
        <>
          <path d="M30 52 C22 10 98 10 90 52 C86 40 80 34 72 32 C66 40 50 40 46 32 C40 38 34 44 30 52 Z" fill={hair} {...outline} />
          <path d="M40 22 L44 4 L54 20 Z" fill={hair} {...outline} />
          <path d="M52 18 L60 0 L68 18 Z" fill={hair} {...outline} />
          <path d="M66 20 L80 6 L80 26 Z" fill={hair} {...outline} />
        </>
      )}

      {/* face */}
      <g transform={`translate(${gaze} 0)`}>
        {hug ? (
          <>
            <path d="M42 58 Q50 48 58 58" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <path d="M64 58 Q72 48 80 58" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="50" cy="57" rx="7.5" ry="9" fill="#fff" stroke={INK} strokeWidth="2" />
            <ellipse cx="71" cy="57" rx="7.5" ry="9" fill="#fff" stroke={INK} strokeWidth="2" />
            <circle cx={51 + gaze * 0.5} cy="59" r="4.8" fill={iris} />
            <circle cx={72 + gaze * 0.5} cy="59" r="4.8" fill={iris} />
            <circle cx={52.5 + gaze * 0.5} cy="57" r="1.5" fill="#fff" />
            <circle cx={73.5 + gaze * 0.5} cy="57" r="1.5" fill="#fff" />
          </>
        )}
        <circle cx="42" cy="70" r="5" fill="#e58a7a" opacity="0.55" />
        <circle cx="79" cy="70" r="5" fill="#e58a7a" opacity="0.55" />
        {run || hug ? (
          <path d="M52 72 Q61 84 70 72 Z" fill="#7a2a2a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        ) : (
          <path d="M53 72 Q61 79 69 72" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        )}
      </g>
    </motion.svg>
  )
}