import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { content } from '../data/content'
import Decor from './Decor'
import Butterflies from './Butterflies'

export default function Cover({ onOpen }) {
  const { him, landing } = content

  return (
    <motion.main
      className="cover"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      transition={{ duration: 0.9 }}
    >
      <Decor />
      <div className="cover-layout">
      <motion.figure
        className="print"
        initial={{ opacity: 0, y: 30, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ delay: 0.4, duration: 1.2, ease: 'easeOut' }}
      >
        <span className="print-tape" />
        <img src="/flowers/bouquet.jpg" alt="" draggable="false" />
      </motion.figure>
      <div className="cover-inner">
      <motion.small
        className="label"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        {landing.label}
      </motion.small>

      <motion.h1
        className="title"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        <span className="t-line">{landing.headline},</span>
        <span className="t-line t-name">{him.name}</span>
        <Butterflies />
      </motion.h1>

      <motion.p
        className="subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        {landing.subline}
      </motion.p>

      <motion.button
        className="btn"
        onClick={onOpen}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        whileTap={{ y: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        {landing.button} <ArrowRight size={18} style={{ verticalAlign: '-3px', marginLeft: 6 }} />
      </motion.button>
      </div>
      </div>
    </motion.main>
  )
}