import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUp, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

export const ease = [0.22, 0.7, 0.25, 1] as const

/** Word-by-word heading reveal. Screen readers get the sentence as one string. */
export function Words({ text, delay = 0, accent }: { text: string; delay?: number; accent?: string }) {
  return <motion.span aria-label={text} role="text" initial="hide" whileInView="show" viewport={{ once: true }} transition={{ staggerChildren: 0.075, delayChildren: delay }}>
    {text.split(' ').map((w, i) => <span key={i} aria-hidden><span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] pr-[0.04em] align-bottom">
      <motion.span className={`inline-block ${w === accent ? 'italic text-terra-deep' : ''}`} variants={{ hide: { y: '105%' }, show: { y: 0, transition: { duration: 0.85, ease } } }}>{w}</motion.span></span> </span>)}
  </motion.span>
}

export function Rise({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay, ease }}>{children}</motion.div>
}

/** Restrained scroll parallax, switched off for reduced motion. */
export function Drift({ children, by = 40, className = '' }: { children: ReactNode; by?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null), reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [by, -by])
  return <div ref={ref} className={className}><motion.div className="h-full w-full" style={reduce ? undefined : { y }}>{children}</motion.div></div>
}

export function Progress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-terra via-gold to-sage" style={{ scaleX }} />
}

export function BackToTop() {
  const [show, set] = useState(false)
  useEffect(() => { const f = () => set(scrollY > 700); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return <AnimatePresence>{show && <motion.button aria-label="Back to top" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} whileHover={{ y: -4 }}
    onClick={() => scrollTo({ top: 0 })} className="fixed bottom-5 right-5 z-30 grid size-12 place-items-center rounded-full border border-gold bg-forest text-ivory shadow-lg"><ArrowUp size={18} /></motion.button>}</AnimatePresence>
}

/** Accessible image viewer: arrows, Escape, focus kept inside and returned on close. */
export function Lightbox({ items, index, onChange }: { items: { src: string; title: string; url: string }[]; index: number | null; onChange: (i: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const open = index !== null
  useEffect(() => { const d = ref.current!; if (open && !d.open) d.showModal(); if (!open && d.open) d.close() }, [open])
  const go = (step: number) => onChange(((index ?? 0) + step + items.length) % items.length)
  const [failed, setFailed] = useState('')
  const item = items[index ?? 0]
  return <dialog ref={ref} onClose={() => onChange(null)} aria-label="Book cover viewer" onClick={e => e.target === ref.current && onChange(null)}
    onKeyDown={e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}
    className="lightbox m-auto w-[min(92vw,30rem)] bg-ivory p-4 text-ink">
    <AnimatePresence mode="wait">{open && <motion.figure key={index} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}>
      <div className="grid h-[60vh] place-items-center bg-white p-4">{failed === item.src ? <p className="text-center font-serif text-3xl text-forest">{item.title}<span className="mt-3 block font-sans text-sm text-ink">Cover image did not load.</span></p> : <img src={item.src} alt={`Cover of ${item.title}`} onError={() => setFailed(item.src)} className="max-h-full min-h-0 max-w-full object-contain" />}</div>
      <figcaption className="mt-3 text-center"><p className="font-serif text-2xl text-forest">{item.title}</p><a href={item.url} target="_blank" rel="noreferrer" className="ul-link text-sm font-medium">View in the store</a></figcaption>
    </motion.figure>}</AnimatePresence>
    <div className="mt-3 flex justify-between">{([['Previous cover', ChevronLeft, () => go(-1)], ['Close', X, () => onChange(null)], ['Next cover', ChevronRight, () => go(1)]] as const).map(([l, Icon, f]) =>
      <motion.button key={l} aria-label={l} onClick={f} whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.92 }} className="grid size-12 place-items-center border border-forest text-forest"><Icon size={18} /></motion.button>)}</div>
  </dialog>
}
