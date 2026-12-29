import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import flower from '../assets/flower.webp'
import education from '../assets/education.webp'
import music from '../assets/music.webp'
import earth from '../assets/earth.webp'
import humans from '../assets/humans.webp'
import potential from '../assets/potential.webp'
import { ease } from './motion'

const SITE = 'https://inspirition.biz'
// Positions follow Dr Isabel's own composition, as percentages of the painting.
const petals = [
  { name: 'The Speaking House: The New Education', img: education, to: '/speaking-house', pos: { left: '24.5%', top: '8.5%', width: '50%' } },
  { name: 'Inspirition: The New Music', img: music, to: '/speaking-house#music', pos: { left: '9%', top: '38%', width: '28%' } },
  { name: 'Dr Isabel Aimee: Activating Human Potential', img: potential, to: '/about', pos: { left: '39.5%', top: '40.5%', width: '23.5%' } },
  { name: 'Family: The New Earth', img: earth, to: `${SITE}/family-new-earth-/family-the-new-earth-.html`, pos: { left: '72%', top: '37%', width: '18.5%' } },
  { name: 'Living & Learning: The New Humans', img: humans, to: `${SITE}/-living--learning-the-new-humans/living--learning-the-new-humans.html`, pos: { left: '33%', top: '66%', width: '38%' } },
]
export { flower, education, music, earth, humans, potential, SITE }

export function FlowerMap() {
  return <div>
    <motion.div className="relative mx-auto aspect-square w-full max-w-2xl" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.3 }} transition={{ staggerChildren: 0.18 }}>
      <motion.img src={flower} alt="Watercolour painting of a four-petalled flower" className="h-full w-full shadow-2xl" variants={{ hide: { opacity: 0, scale: 0.92, rotate: -4 }, show: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 1.3, ease } } }} />
      {petals.map(p => {
        const out = p.to.startsWith('http')
        const img = <img src={p.img} alt={p.name} className="w-full drop-shadow-[0_0_6px_#fff] transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110" />
        return <motion.div key={p.name} className="absolute" style={p.pos} variants={{ hide: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}>
          {out ? <a href={p.to} target="_blank" rel="noreferrer" className="group block">{img}</a> : <Link to={p.to} className="group block">{img}</Link>}
        </motion.div>
      })}
    </motion.div>
    <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-x-7 gap-y-2 text-sm font-medium text-forest">{petals.map(p => <li key={p.name}>{p.to.startsWith('http')
      ? <a className="ul-link" href={p.to} target="_blank" rel="noreferrer">{p.name} ↗</a> : <Link className="ul-link" to={p.to}>{p.name}</Link>}</li>)}</ul>
  </div>
}
