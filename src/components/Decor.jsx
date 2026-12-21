import { motion, useReducedMotion } from 'framer-motion'
import { content } from '../data/content'

// Muted vintage palette
const P = {
  burgundy: '#8f2f3a',
  red: '#b4473f',
  pink: '#e3a3a8',
  pale: '#f3cfd0',
  cream: '#fffaf0',
  sage: '#9aab84',
  sageDark: '#6f8060',
  brown: '#6b4a3f',
  gold: '#d6ad5e',
  yellow: '#e8c066',
}

/* ---------- little illustrations ---------- */

function Daisy() {
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cx="0" cy="-10" rx="3.5" ry="8.5" transform={`rotate(${i * 30})`} fill={P.cream} stroke={P.brown} strokeWidth="0.7" />
      ))}
      <circle r="4.4" fill={P.yellow} stroke={P.brown} strokeWidth="0.7" />
      <circle cx="-1.3" cy="-1" r="0.7" fill={P.brown} />
      <circle cx="1.4" cy="0.8" r="0.7" fill={P.brown} />
      <circle cx="0.4" cy="-2" r="0.6" fill={P.brown} />
    </g>
  )
}

function Blossom() {
  return (
    <g>
      {Array.from({ length: 5 }, (_, i) => (
        <path key={i} d="M0 0 C-8 -5 -7 -16 0 -14.5 C7 -16 8 -5 0 0Z" transform={`rotate(${i * 72})`} fill={P.pink} stroke="#b9737c" strokeWidth="0.7" />
      ))}
      <circle r="2.8" fill={P.yellow} stroke={P.brown} strokeWidth="0.6" />
      {Array.from({ length: 5 }, (_, i) => (
        <circle key={i} cx={Math.cos((i * 72 * Math.PI) / 180) * 5} cy={Math.sin((i * 72 * Math.PI) / 180) * 5} r="0.7" fill={P.burgundy} />
      ))}
    </g>
  )
}

function Leaf({ x, y, r, s = 1, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${flip ? -1 : 1})`}>
      <path d="M0 0 C6 -7 16 -7 24 0 C16 7 6 7 0 0Z" fill={P.sage} stroke={P.sageDark} strokeWidth="0.8" />
      <path d="M2 0 L21 0" stroke={P.sageDark} strokeWidth="0.6" fill="none" />
    </g>
  )
}

function Bud({ x, y, r = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path d="M0 0 C1 8 -3 14 -2 22" stroke={P.sageDark} strokeWidth="0.9" fill="none" />
      <circle cx="0" cy="0" r="3" fill={P.pale} stroke="#b9737c" strokeWidth="0.7" />
      <circle cx="0" cy="-0.5" r="1" fill={P.burgundy} />
    </g>
  )
}

function Berries({ x, y, r = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path d="M0 0 C6 -4 12 -4 18 0" stroke={P.sageDark} strokeWidth="0.9" fill="none" />
      {[3, 9, 15].map((cx, i) => (
        <circle key={i} cx={cx} cy={i === 1 ? -3.2 : -1.6} r="2.2" fill={P.burgundy} opacity="0.85" />
      ))}
    </g>
  )
}

// A branch of leaves and flowers growing out of a corner (300 x 300 design space)
function CornerArt({ swap }) {
  const Big = swap ? Blossom : Daisy
  const Small = swap ? Daisy : Blossom
  return (
    <g>
      {/* main branch */}
      <path d="M-10 64 C48 60 98 96 152 176" stroke={P.sageDark} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <Leaf x={32} y={69} r={-26} />
      <Leaf x={32} y={69} r={58} s={0.8} />
      <Leaf x={72} y={88} r={-6} />
      <Leaf x={72} y={88} r={78} s={0.85} />
      <Leaf x={112} y={124} r={10} s={0.95} />
      <Leaf x={112} y={124} r={92} s={0.8} />
      <Leaf x={138} y={153} r={20} s={0.8} />

      {/* top branch */}
      <path d="M70 -10 C92 20 130 34 192 30" stroke={P.sageDark} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <Leaf x={92} y={16} r={30} s={0.8} flip />
      <Leaf x={120} y={30} r={-12} s={0.85} />
      <Leaf x={150} y={36} r={30} s={0.75} flip />
      <Berries x={168} y={28} r={-6} />

      {/* flowers */}
      <g transform="translate(58 40) scale(1.15) rotate(12)"><Big /></g>
      <g transform="translate(22 104) scale(1.25) rotate(-8)"><Big /></g>
      <g transform="translate(100 84) scale(0.95) rotate(20)"><Small /></g>
      <g transform="translate(154 178) scale(1.05) rotate(-14)"><Small /></g>
      <g transform="translate(196 30) scale(0.8) rotate(6)"><Small /></g>
      <g transform="translate(138 52) scale(0.65) rotate(-10)"><Big /></g>

      {/* little buds */}
      <Bud x={40} y={22} r={-20} />
      <Bud x={4} y={150} r={-100} />
      <Bud x={128} y={210} r={-170} />
    </g>
  )
}

/* ---------- burgundy lilies ---------- */

const LILY = { deep: '#4a0d16', dark: '#7a1624', mid: '#9b1f30', light: '#c4414f' }

const SPECKLES = [
  [0, -8], [-3, -12], [3, -13], [-1, -17], [4, -19], [-4, -20], [1, -23], [-2, -26], [3, -27],
]

function Lily() {
  // long, slim petals whose tips curl back, like a real lily
  const petal = 'M0 -3 C-7 -12 -10 -30 -5 -44 Q0 -53 7 -47 C8 -33 7 -13 0 -3Z'
  const stamens = [-34, -4, 28, 62, 98, 130]
  return (
    <g>
      {[30, 90, 150, 210, 270, 330].map((a, i) => (
        <g key={a} transform={`rotate(${a}) scale(${i % 2 ? -0.92 : 0.92} 0.92)`}>
          <path d={petal} fill={LILY.dark} stroke={LILY.deep} strokeWidth="0.8" />
          <path d="M0 -6 C0 -20 0 -32 1 -42" stroke={LILY.light} strokeWidth="1.1" opacity="0.5" fill="none" strokeLinecap="round" />
        </g>
      ))}
      {[0, 60, 120, 180, 240, 300].map((a, i) => (
        <g key={a} transform={`rotate(${a}) scale(${i % 2 ? -1 : 1} 1)`}>
          <path d={petal} fill={LILY.mid} stroke={LILY.deep} strokeWidth="0.8" />
          <path d="M0 -6 C0 -20 0 -32 1 -43" stroke={LILY.light} strokeWidth="1.4" opacity="0.6" fill="none" strokeLinecap="round" />
          <path d="M-4 -18 C-6 -28 -4 -36 -2 -42" stroke={LILY.deep} strokeWidth="0.6" fill="none" opacity="0.45" />
          {SPECKLES.map(([x, y], j) => (
            <circle key={j} cx={x} cy={y} r="0.85" fill={LILY.deep} opacity="0.8" />
          ))}
        </g>
      ))}
      <circle r="5" fill={LILY.deep} opacity="0.75" />
      {stamens.map((a, i) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={`M0 0 L0 ${-15 - (i % 2) * 2}`} stroke="#c9a96a" strokeWidth="0.9" strokeLinecap="round" />
          <ellipse cx="0" cy={-17 - (i % 2) * 2} rx="1.4" ry="3.2" fill="#3b1a14" />
        </g>
      ))}
      <path d="M0 0 L2 -20" stroke="#d6bb7e" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="2" cy="-21" r="1.5" fill="#8a4b2f" />
    </g>
  )
}

function LilyBud({ x, y, r = 0, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 40 C0 24 0 14 0 4" stroke={P.sageDark} strokeWidth="1.3" fill="none" />
      <path d="M0 6 C-9 -2 -9 -22 0 -34 C9 -22 9 -2 0 6Z" fill={LILY.mid} stroke={LILY.deep} strokeWidth="0.8" />
      <path d="M0 4 C-3 -6 -3 -20 0 -31" stroke={LILY.light} strokeWidth="1.2" fill="none" opacity="0.6" strokeLinecap="round" />
      <path d="M-4 8 C-8 2 -8 -4 -6 -8 M4 8 C8 2 8 -4 6 -8" stroke={P.sageDark} strokeWidth="0.8" fill="none" />
    </g>
  )
}

function LongLeaf({ x, y, r, s = 1, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${flip ? -1 : 1})`}>
      <path d="M0 0 C14 -7 40 -7 58 0 C40 7 14 7 0 0Z" fill="#62775a" stroke="#475a40" strokeWidth="0.8" />
      <path d="M3 0 L54 0" stroke="#475a40" strokeWidth="0.7" fill="none" />
    </g>
  )
}

// Delicate sprigs of tiny red blossoms, like baby's breath
function Sprig({ x, y, r = 0, s = 1 }) {
  const ends = [[0, -34], [-11, -28], [11, -26], [-7, -38], [8, -38], [-16, -20], [16, -19], [0, -24], [-4, -30], [5, -32]]
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path
        d="M0 0 L0 -34 M0 -12 L-11 -28 M0 -12 L11 -26 M0 -22 L-7 -38 M0 -22 L8 -38 M-6 -17 L-16 -20 M6 -17 L16 -19"
        stroke="#7a3a3a"
        strokeWidth="0.7"
        fill="none"
        strokeLinecap="round"
      />
      {ends.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 2 : 1.5} fill={i % 2 ? '#a3202f' : '#c4535a'} />
      ))}
      {[[-3, -27], [3, -20], [-9, -33], [10, -32]].map(([cx, cy], i) => (
        <circle key={`d${i}`} cx={cx} cy={cy} r="1" fill="#8f1d2c" />
      ))}
    </g>
  )
}

// A corner bouquet of burgundy lilies (300 x 300 design space)
function LilyArt() {
  return (
    <g>
      {/* stem and long leaves */}
      <path d="M-12 -8 C38 22 92 62 150 130" stroke={P.sageDark} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <LongLeaf x={6} y={4} r={52} s={0.95} />
      <LongLeaf x={30} y={24} r={14} s={0.8} flip />
      <LongLeaf x={92} y={78} r={70} s={0.9} />
      <LongLeaf x={110} y={98} r={20} s={0.75} flip />
      <LongLeaf x={132} y={118} r={88} s={0.7} />

      {/* airy red sprigs behind the flowers */}
      <Sprig x={96} y={44} r={38} s={1.15} />
      <Sprig x={24} y={118} r={-34} s={1.1} />
      <Sprig x={176} y={84} r={62} s={1.05} />
      <Sprig x={118} y={176} r={150} s={1} />
      <Sprig x={50} y={170} r={-60} s={0.9} />

      {/* buds */}
      <LilyBud x={14} y={146} r={-24} s={0.8} />
      <LilyBud x={184} y={20} r={66} s={0.7} />

      {/* flowers */}
      <g transform="translate(66 64) scale(1.08) rotate(16)"><Lily /></g>
      <g transform="translate(154 138) scale(0.88) rotate(-22)"><Lily /></g>
    </g>
  )
}

function Heart({ size = 20, color = P.red, fill = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
      <path
        d="M12 21 C2 14 1 7.5 5.2 4.8 C8.2 2.9 11 4.6 12 7 C13 4.6 15.8 3 18.8 4.8 C23 7.5 22 14 12 21Z"
        fill={fill ? color : 'none'}
        fillOpacity={fill ? 0.9 : 0}
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {fill && <path d="M6.5 8 C6.8 6.8 8 6.2 9 6.6" stroke="#fff" strokeOpacity="0.5" strokeWidth="1" fill="none" strokeLinecap="round" />}
    </svg>
  )
}

function Sparkle({ size = 14, color = P.gold }) {
  return (
    <svg width={size} height={size} viewBox="-10 -10 20 20" aria-hidden="true" style={{ display: 'block' }}>
      <path d="M0 -9 C1 -3 3 -1 9 0 C3 1 1 3 0 9 C-1 3 -3 1 -9 0 C-3 -1 -1 -3 0 -9Z" fill={color} />
    </svg>
  )
}

function Dot({ size = 4, color = P.gold }) {
  return <span style={{ display: 'block', width: size, height: size, borderRadius: '50%', background: color }} />
}

// tiny scrapbook doodles drawn with a pen line
function Doodle({ kind, color = P.brown }) {
  const common = { fill: 'none', stroke: color, strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (kind === 'swirl')
    return (<svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true"><path {...common} d="M3 22 C2 8 20 3 25 13 C29 21 17 25 14 18 C12 13 19 11 20 15" /></svg>)
  if (kind === 'squiggle')
    return (<svg width="54" height="14" viewBox="0 0 54 14" aria-hidden="true"><path {...common} d="M2 8 q6 -9 12 0 t12 0 t12 0 t12 0" /></svg>)
  if (kind === 'star')
    return (<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path {...common} d="M13 3 L15.8 10 L23 10.5 L17.4 15.2 L19.2 22.4 L13 18.4 L6.8 22.4 L8.6 15.2 L3 10.5 L10.2 10Z" /></svg>)
  if (kind === 'cross')
    return (<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path {...common} d="M2 2 L12 12 M12 2 L2 12" /></svg>)
  if (kind === 'arc')
    return (<svg width="60" height="24" viewBox="0 0 60 24" aria-hidden="true"><path {...common} strokeDasharray="2 5" d="M2 20 Q30 -8 58 20" /></svg>)
  if (kind === 'sprig')
    return (<svg width="28" height="40" viewBox="0 0 28 40" aria-hidden="true"><path {...common} d="M14 38 C14 26 14 14 14 4 M14 28 C8 26 5 22 4 17 C10 18 13 22 14 28 M14 20 C20 18 23 14 24 9 C18 10 15 14 14 20" /></svg>)
  return null
}

/* ---------- gentle floating wrapper ---------- */

function Float({ children, x, y, size = 0, amp = 8, rot = 0, dur = 7, delay = 0, hide, still }) {
  const reduce = useReducedMotion()
  const animate = still || reduce ? {} : { y: [0, -amp, 0], rotate: [rot, rot + 5, rot] }
  return (
    <div className={`deco ${hide ? 'hide-' + hide : ''}`} style={{ left: x, top: y, marginLeft: -size / 2, marginTop: -size / 2 }}>
      <motion.div
        initial={{ opacity: 0, rotate: rot }}
        animate={{ opacity: 1, ...animate }}
        transition={{
          opacity: { duration: 1.4, delay: 0.6 + delay * 0.2 },
          y: { duration: dur, repeat: Infinity, ease: 'easeInOut', delay },
          rotate: { duration: dur, repeat: Infinity, ease: 'easeInOut', delay },
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}

function Twinkle({ children, x, y, size = 12, dur = 4, delay = 0, hide }) {
  const reduce = useReducedMotion()
  return (
    <div className={`deco ${hide ? 'hide-' + hide : ''}`} style={{ left: x, top: y, marginLeft: -size / 2, marginTop: -size / 2 }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={reduce ? { opacity: 0.8 } : { opacity: [0.25, 1, 0.25], scale: [0.8, 1.15, 0.8] }}
        transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        {children}
      </motion.div>
    </div>
  )
}

function Corner({ pos, swap, lily, delay = 0 }) {
  const reduce = useReducedMotion()
  const origin = { tl: '0% 0%', tr: '100% 0%', bl: '0% 100%', br: '100% 100%' }[pos]
  return (
    <motion.div
      className={`corner ${pos}`}
      style={{ transformOrigin: origin }}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={reduce ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, rotate: [0, 1.1, 0] }}
      transition={{
        opacity: { duration: 1.4, delay: 0.3 },
        scale: { duration: 1.6, delay: 0.3, ease: 'easeOut' },
        rotate: { duration: 9, repeat: Infinity, ease: 'easeInOut', delay },
      }}
    >
      <svg viewBox="0 0 300 300" aria-hidden="true">
        {lily ? <LilyArt /> : <CornerArt swap={swap} />}
      </svg>
    </motion.div>
  )
}

/* ---------- the whole decoration layer ---------- */

export default function Decor() {
  const note = content.landing.footnote ?? 'made with love'

  return (
    <div className="decor" aria-hidden="true">
      <div className="tape" />

      <Corner pos="tl" />
      <Corner pos="tr" lily delay={1.5} />
      <Corner pos="bl" lily delay={3} />
      <Corner pos="br" delay={4.5} />

      {/* hearts */}
      <Float x="29%" y="13%" size={22} rot={-14} dur={7} amp={8}><Heart size={22} color={P.red} /></Float>
      <Float x="63%" y="10%" size={16} rot={12} dur={8} amp={6} delay={1}><Heart size={16} color={P.pink} /></Float>
      <Float x="47%" y="17%" size={12} rot={-6} dur={9} amp={5} delay={2}><Heart size={12} color={P.burgundy} fill={false} /></Float>
      <Float x="72%" y="21%" size={26} rot={18} dur={8} amp={7} delay={0.5} hide="sm"><Heart size={26} color={P.pink} fill={false} /></Float>
      <Float x="25%" y="82%" size={18} rot={10} dur={8} amp={7} delay={1.5}><Heart size={18} color={P.burgundy} /></Float>
      <Float x="66%" y="84%" size={24} rot={-10} dur={7} amp={8} delay={2.5}><Heart size={24} color={P.pink} /></Float>
      <Float x="45%" y="89%" size={12} rot={8} dur={9} amp={5} delay={0.8}><Heart size={12} color={P.red} fill={false} /></Float>
      <Float x="7%" y="47%" size={20} rot={-18} dur={9} amp={6} delay={1.2} hide="sm"><Heart size={20} color={P.red} /></Float>
      <Float x="93%" y="55%" size={18} rot={14} dur={8} amp={6} delay={2.2} hide="sm"><Heart size={18} color={P.pink} /></Float>

      {/* loose flowers drifting slowly */}
      <Float x="18%" y="61%" size={34} rot={10} dur={10} amp={6} delay={1} hide="sm"><svg width="34" height="34" viewBox="-17 -17 34 34"><Daisy /></svg></Float>
      <Float x="87%" y="33%" size={46} rot={-8} dur={11} amp={6} delay={2} hide="sm"><svg width="50" height="50" viewBox="-50 -50 100 100"><Lily /></svg></Float>

      {/* sparkles and dots */}
      <Twinkle x="20%" y="20%" size={14} dur={4}><Sparkle size={14} /></Twinkle>
      <Twinkle x="78%" y="14%" size={10} dur={5} delay={1}><Sparkle size={10} color={P.burgundy} /></Twinkle>
      <Twinkle x="55%" y="7%" size={16} dur={4.5} delay={0.5}><Sparkle size={16} /></Twinkle>
      <Twinkle x="35%" y="26%" size={9} dur={5} delay={2} hide="sm"><Sparkle size={9} color={P.pink} /></Twinkle>
      <Twinkle x="84%" y="76%" size={14} dur={4} delay={1.5}><Sparkle size={14} /></Twinkle>
      <Twinkle x="16%" y="86%" size={10} dur={5} delay={0.8}><Sparkle size={10} color={P.burgundy} /></Twinkle>
      <Twinkle x="58%" y="93%" size={12} dur={4.5} delay={2.4}><Sparkle size={12} /></Twinkle>
      <Twinkle x="90%" y="44%" size={9} dur={5} delay={3} hide="sm"><Sparkle size={9} /></Twinkle>
      <Twinkle x="5%" y="36%" size={10} dur={4.5} delay={1.8} hide="sm"><Sparkle size={10} color={P.pink} /></Twinkle>
      <Twinkle x="41%" y="11%" size={4}><Dot size={4} color={P.gold} /></Twinkle>
      <Twinkle x="69%" y="27%" size={3} delay={1} hide="sm"><Dot size={3} color={P.burgundy} /></Twinkle>
      <Twinkle x="31%" y="75%" size={4} delay={2}><Dot size={4} color={P.pink} /></Twinkle>
      <Twinkle x="74%" y="90%" size={4} delay={0.5}><Dot size={4} color={P.gold} /></Twinkle>
      <Twinkle x="52%" y="14%" size={3} delay={1.5}><Dot size={3} color={P.pink} /></Twinkle>
      <Twinkle x="10%" y="58%" size={3} delay={2.5} hide="sm"><Dot size={3} color={P.gold} /></Twinkle>

      {/* scrapbook doodles and little handwritten accents */}
      <Float x="22%" y="9%" size={34} rot={-8} still hide="sm"><Doodle kind="swirl" color={P.brown} /></Float>
      <Float x="76%" y="88%" size={54} rot={-4} still hide="sm"><Doodle kind="squiggle" color={P.burgundy} /></Float>
      <Float x="8%" y="41%" size={26} rot={8} still hide="sm"><Doodle kind="star" color={P.burgundy} /></Float>
      <Float x="82%" y="9%" size={60} rot={6} still hide="sm"><Doodle kind="arc" color={P.brown} /></Float>
      <Float x="33%" y="87%" size={14} rot={0} still><Doodle kind="cross" color={P.burgundy} /></Float>
      <Float x="90%" y="68%" size={28} rot={14} still hide="sm"><Doodle kind="sprig" color={P.sageDark} /></Float>
      <Float x="8%" y="76%" size={28} rot={-12} still hide="sm"><Doodle kind="sprig" color={P.sageDark} /></Float>

      <div className="scribble xo hide-sm">xoxo</div>
      <div className="scribble footnote">{note}</div>
    </div>
  )
}