import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { Editorial } from '../components/blocks'
import { Drift, Rise, Words } from '../components/motion'
import { earth, flower, humans, potential, SITE } from '../components/FlowerMap'
import { Button, photo, Picture, Reveal, SectionHead, TextLink } from '../components/ui'
import { links } from '../data/content'

const story = [
  ['An artistic beginning', 'Isabel began ballet at three and won her first singing competition at five. She was first published at eight. She is a great-niece of the artists Rex and Laurence Whistler.'],
  ['Music and expression', 'Dancer, singer and songwriter, she has performed with two dance companies, acted in productions in the UK and Germany and released three albums. In her own words, she sang before she spoke.'],
  ['Education', 'Trained in landscape architecture, she was invited to study for a PhD in architecture, asking how children learn and how they can keep their connection to nature. She has spent more than twenty years teaching and encouraging children, and has helped design school and kindergarten playgrounds together with them.'],
  ['Publishing', 'Through INSPIRITION Publishing she writes for children and for the adults around them: the Milo & Teal and Elphie stories, handbooks for home learning, and guides to voice, acting and creativity.'],
  ['Nature, children and learning', 'She believes children carry imagination and an inner guidance of their own, and that parents benefit from finding that connection again too.'],
]
const areas = [
  ['Music and performance', 'Songs, albums, voice work and stage.', '/speaking-house#music', 'Listen'],
  ['Writing and publishing', 'Stories for children, guides for grown-ups.', '/books', 'Read'],
  ['Children’s education', 'The Speaking House and learning through nature.', '/speaking-house', 'Discover'],
  ['Art and creative expression', 'Painting, wallpapers, fabrics and interior colour.', links.interiors, 'View the designs'],
  ['Speaking and conversations', 'Talks, interviews, podcasts and The Heavenly Tea.', '/speaking-house#resources', 'Tune in'],
]
const record = [
  ['Education', 'PhD in architecture, with research into children’s learning. Studies in landscape architecture.'],
  ['Teaching', 'Over twenty years with children, including work informed by Steiner and free schools, Stadt + Natur in Germany and Rebeca and Mauricio Wild’s Pestalozzi school. Performing arts teaching at Perrott Hill School.'],
  ['Art', 'Artist in residence, Debut Contemporary, 2013–2014. Ran The Art Tree, an arts centre and gallery in Somerset.'],
  ['Recognition', 'Included in Marquis Who’s Who (announced August 2020).'],
]
function Journey() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  return <ol ref={ref} className="relative mt-14">
    <span aria-hidden className="absolute bottom-0 left-2 top-0 w-px bg-forest/15 md:left-1/2" />
    <motion.span aria-hidden style={{ scaleY }} className="absolute bottom-0 left-2 top-0 w-0.5 origin-top bg-terra md:left-1/2" />
    {story.map(([h, t], i) => <li key={h} className={`relative pb-14 pl-10 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}>
      <motion.span aria-hidden initial={{ scale: 0.4, backgroundColor: '#F5F0E6' }} whileInView={{ scale: 1, backgroundColor: '#B97555' }} viewport={{ once: true, margin: '0px 0px -30% 0px' }}
        className={`absolute top-2 size-4 rounded-full border-2 border-terra left-0 ${i % 2 ? 'md:-left-2' : 'md:left-auto md:-right-2'}`} />
      <motion.div initial={{ opacity: 0, x: i % 2 ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8 }}>
        <h3 className="text-3xl text-forest">{h}</h3><p className="mt-3">{t}</p></motion.div>
    </li>)}
  </ol>
}
export default function About() {
  return <>
    <section className="wrap grid items-end gap-10 py-10 lg:grid-cols-12 lg:py-16">
      <div className="lg:col-span-7 lg:pb-10"><Rise delay={0.2}><p className="eyebrow text-terra-deep">About Isabel</p></Rise>
        <h1 className="mt-6 text-5xl text-forest sm:text-7xl"><Words text="Meet Dr Isabel Aimee Berkeley." delay={0.3} /></h1>
        <Rise delay={0.9}><p className="mt-7 font-serif text-3xl italic text-terra-deep">An Artist, Author, Educator and Creative Explorer.</p></Rise></div>
      <Picture eager src={photo('about-portrait')} alt="Dr Isabel Aimee Berkeley" scene="studio" note="Portrait to come" className="lg:col-span-5" />
    </section>
    <section className="bg-white py-24"><div className="wrap"><img src={potential} alt="Dr Isabel Aimee: Activating Human Potential" className="mx-auto mb-12 w-full max-w-sm" /><SectionHead eyebrow="Biography" title="Her story" />
      <Journey />
    </div></section>
    <section className="wrap py-24">
      <Editorial eyebrow="Philosophy" title="Creativity Begins With Curiosity." image={<Drift by={24}><Picture src={flower} alt="Watercolour flower painting from INSPIRITION" ratio="aspect-square" /></Drift>}>
        <p>Isabel’s teaching starts with rapport and listening. Technique comes after, once someone feels safe enough to try.</p>
        <p>A song, a role, a drawing or a movement can hold a feeling that is hard to say outright. Time outdoors gives that expression somewhere to grow.</p>
        <p>This applies at two years old or seventy, including for learners with dyslexia or autism.</p>
      </Editorial>
    </section>
    <section aria-label="Musical identity" className="relative overflow-hidden bg-forest py-20 text-ivory"><div aria-hidden className="glow -right-20 -top-20 size-96 bg-terra/30" />
      <motion.ul className="wrap relative flex flex-wrap justify-center gap-x-10 gap-y-3" initial="hide" whileInView="show" viewport={{ once: true }} transition={{ staggerChildren: 0.14 }}>
        {['Singer', 'Songwriter', 'Dancer', 'Performer', 'Producer'].map((w, i) => <motion.li key={w} variants={{ hide: { opacity: 0, y: 30, scale: 0.85 }, show: { opacity: 1, y: 0, scale: 1 } }} className={`font-serif text-4xl sm:text-6xl ${i % 2 ? 'italic text-gold' : ''}`}>{w}</motion.li>)}
      </motion.ul></section>
    <section className="bg-[#dde1d1] py-24"><div className="wrap"><SectionHead eyebrow="Practice" title="Areas of work" />
      <div className="mt-12 grid gap-px bg-forest/25 sm:grid-cols-2 lg:grid-cols-6">{areas.map(([h, t, to, c], i) =>
        <Reveal key={h} delay={i * 0.08} className={`bg-ivory p-8 ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === 4 ? 'sm:col-span-2' : ''}`}><p className="font-serif text-xl text-terra-deep">0{i + 1}</p><h3 className="mt-6 text-3xl text-forest">{h}</h3><p className="my-3">{t}</p><TextLink to={to}>{c}</TextLink></Reveal>)}</div>
    </div></section>
    <section className="bg-white py-24"><div className="wrap"><SectionHead eyebrow="Also part of the work" title="Family and everyday living">Two further strands, found on inspirition.biz.</SectionHead>
      <div className="mt-12 grid gap-12 sm:grid-cols-2">{[[earth, 'Family: The New Earth', `${SITE}/family-new-earth-/family-the-new-earth-.html`, 'w-44'], [humans, 'Living & Learning: The New Humans', `${SITE}/-living--learning-the-new-humans/living--learning-the-new-humans.html`, 'w-64']].map(([img, name, url, w], i) =>
        <Reveal key={name} delay={i * 0.12} className="flex flex-col items-center justify-between gap-6 border-t border-gold pt-8"><div className="grid h-56 place-items-center"><img src={img} alt={name} className={w} /></div><TextLink to={url}>Explore {name}</TextLink></Reveal>)}</div>
    </div></section>
    <section className="wrap py-24"><SectionHead eyebrow="Background" title="Recognition and experience" />
      <dl className="mt-10">{record.map(([h, t]) => <Reveal key={h} className="grid gap-2 border-b border-forest/15 py-6 md:grid-cols-12"><dt className="font-serif text-2xl text-forest md:col-span-3 md:col-start-4">{h}</dt><dd className="md:col-span-6">{t}</dd></Reveal>)}</dl>
    </section>
    <section className="bg-forest py-24 text-center text-ivory"><Reveal className="wrap"><h2 className="text-4xl sm:text-6xl"><Words text="Discover the Work Behind the Ideas." /></h2><div className="mt-9 flex flex-wrap justify-center gap-4"><Button to="/books">Explore the Books</Button><Button to="/speaking-house" tone="light">Visit The Speaking House</Button></div></Reveal></section>
  </>
}
