import { motion } from 'framer-motion'
import { pick } from '../data/content'
import { Picture } from './ui'

/** Her real covers, arranged together. Each one opens its page in the store. */
export function BookStack() {
  const shown = pick('milo-teal-book-1-birds-of-a-feather', 'elphie-the-fae-first-contact', 'gabriel-the-raindrop', 'from-duty-to-joy', 'singing-rainbows')
  return <motion.div className="flex aspect-[4/3] items-center justify-center bg-[#e9d9c8] px-[4%]" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.3 }} transition={{ staggerChildren: 0.12 }}>
    {shown.map((b, i) => <motion.a key={b.slug} href={b.url} target="_blank" rel="noreferrer" aria-label={b.title} className="relative -mx-[2%] block w-[24%] shadow-2xl" style={{ zIndex: 3 - Math.abs(2 - i) }}
      variants={{ hide: { opacity: 0, y: 40, rotate: 0 }, show: { opacity: 1, y: Math.abs(2 - i) * 14, rotate: (i - 2) * 6, scale: i === 2 ? 1.12 : 1 } }} whileHover={{ y: -12, zIndex: 10 }}>
      <Picture eager src={b.image} alt={`Cover of ${b.title}`} title={b.title} tone={i % 2 ? 'forest' : 'sage'} ratio="aspect-[2/3]" /></motion.a>)}
  </motion.div>
}
