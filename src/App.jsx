import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Cover from './components/Cover'
import HugScene from './components/HugScene'

export default function App() {
  const [page, setPage] = useState('cover') // cover -> hug

  return (
    <AnimatePresence mode="wait">
      {page === 'cover' && <Cover key="cover" onOpen={() => setPage('hug')} />}
      {page === 'hug' && <HugScene key="hug" />}
    </AnimatePresence>
  )
}