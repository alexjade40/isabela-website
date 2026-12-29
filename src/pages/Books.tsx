import { useState } from 'react'
import { BookCard, Editorial } from '../components/blocks'
import { Lightbox, Words } from '../components/motion'
import { Button, Picture, Reveal, SectionHead, Sprig, TextLink } from '../components/ui'
import { books, links, pick } from '../data/content'

const of = (c: string) => books.filter(b => b.category === c)
export default function Books() {
  const [zoom, setZoom] = useState<number | null>(null)
  const gallery = books.map(x => ({ src: x.image, title: x.title, url: x.url }))
  const [a, b, c] = pick('milo-teal-book-1-birds-of-a-feather', 'gabriel-the-raindrop', 'the-speaking-house')
  return <>
    <section className="wrap grid items-center gap-12 py-12 lg:grid-cols-2 lg:py-20">
      <Reveal><p className="eyebrow text-terra-deep">INSPIRITION Publishing</p><h1 className="mt-6 text-5xl text-forest sm:text-7xl"><Words text="Stories That Inspire. Ideas That Stay." delay={0.2} /></h1>
        <p className="mt-6 max-w-lg text-lg">Explore the world of INSPIRITION Publishing, where imagination, discovery and creativity come together through books and written works.</p>
        <div className="mt-8 flex flex-wrap gap-4"><Button to="/books#children">Books for Children</Button><Button to="/books#parents" tone="line">Books for Parents</Button></div></Reveal>
      <div className="grid grid-cols-3 items-center gap-3 bg-[#dde1d1] px-4 py-14 sm:gap-5 sm:px-8">{[a, b, c].map((x, i) =>
        <a key={x.slug} href={x.url} target="_blank" rel="noreferrer" aria-label={x.title} className={`block shadow-xl ${i === 1 ? '-translate-y-6' : 'translate-y-4'}`}><Picture eager src={x.image} alt={`Cover of ${x.title}`} ratio="aspect-[2/3]" title={x.title} tone={i === 1 ? 'forest' : 'clay'} /></a>)}</div>
    </section>
    <section className="bg-white py-24"><div className="wrap"><SectionHead eyebrow="The publishing house" title="Books to enliven and encourage">
      <p>INSPIRITION Publishing makes books for children and their parents. The stories invite young readers to feel at home with nature and with themselves. The guides draw on Isabel’s twenty-five years of work with children, the voice and the performing arts.</p></SectionHead>
      <div className="mt-14 grid gap-8 md:grid-cols-2">{[['children', 'Books for Children', a, 'clay'], ['parents', 'Books for Parents', pick('from-duty-to-joy')[0], 'sage']].map(([id, t, cov, tone]) => {
        const x = cov as typeof a
        return <Reveal key={id as string}><div className="group"><div className={`px-[22%] py-10 ${tone === 'clay' ? 'bg-[#e9d9c8]' : 'bg-[#dde1d1]'}`}><Picture src={x.image} alt={`Cover of ${x.title}`} ratio="aspect-[3/4]" fit="object-contain" title={x.title} tone={tone === 'clay' ? 'clay' : 'forest'} /></div>
          <h3 className="mt-5 text-3xl text-forest">{t as string}</h3><TextLink to={`/books#${id}`}>{of(id as string).length} titles</TextLink></div></Reveal> })}</div>
    </div></section>
    <section id="children" className="relative overflow-hidden bg-[#f1e3d3] py-24">
      <Sprig className="absolute -right-6 top-10 h-96 rotate-12 text-terra/30" />
      <div className="wrap relative"><SectionHead eyebrow="For young readers" title="Books for Children">Raindrops with names, friends on the planet Zog and a fae called Elphie. Stories for, as Isabel puts it, small people with wise minds.</SectionHead>
        <div className="mt-14 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">{of('children').map((x, i) => <BookCard detail onZoom={() => setZoom(books.indexOf(x))} key={x.slug} book={x} delay={(i % 4) * 0.1} />)}</div>
        <div className="mt-12"><TextLink to={links.childrenShop}>The children’s collection in the store</TextLink></div></div>
    </section>
    <section id="parents" className="wrap py-24"><SectionHead eyebrow="For parents and educators" title="Books for Parents">Handbooks on home learning, children’s voices, singing, acting and creativity.</SectionHead>
      <div className="mt-14 grid gap-14 lg:grid-cols-2">{of('parents').map((x, i) =>
        <Reveal key={x.slug} delay={(i % 2) * 0.1}><article id={x.slug} className="group grid grid-cols-[6.5rem_1fr] gap-5 border-t border-forest/20 pt-8 sm:grid-cols-[10rem_1fr] sm:gap-8">
          <button type="button" onClick={() => setZoom(books.indexOf(x))} aria-label={`Enlarge cover of ${x.title}`} className="card-lift block w-full cursor-zoom-in self-start"><Picture src={x.image} alt={`Cover of ${x.title}`} ratio="aspect-[3/4]" fit="object-contain" title={x.title} /></button>
          <div className="min-w-0"><p className="eyebrow text-terra-deep">For parents</p><h3 className="mt-2 text-2xl text-forest sm:text-3xl">{x.title}</h3><p className="mt-1 text-sm italic">Dr Isabel Aimee Berkeley</p><p className="my-3">{x.blurb}</p><TextLink to={x.url}>View Book<span className="sr-only">: {x.title}</span></TextLink></div></article></Reveal>)}</div>
      <div className="mt-12"><TextLink to={links.parentsShop}>The parents’ collection in the store</TextLink></div>
    </section>
    <section className="bg-white py-20"><div className="wrap"><SectionHead eyebrow="Also from INSPIRITION" title="Other collections" />
      <div className="mt-12 space-y-16">
        <Editorial title="Consulting" to={links.consulting} cta="View consulting" image={<Picture src={`${links.shop}/cdn/shop/collections/AwakenedSoulsMagazineadMarchcopy.jpg`} alt="INSPIRITION Consulting" scene="talk" ratio="aspect-[16/9]" />}><p>One-hour sessions with Dr Isabel, with a recording to keep.</p></Editorial>
        <Editorial flip title="Interior Design" to={links.interiors} cta="View interior design" image={<Picture src={`${links.shop}/cdn/shop/collections/1767926-0.jpg`} alt="INSPIRITION Interior Design" scene="studio" ratio="aspect-[16/9]" />}><p>Art for the home: wallpapers, fabrics, bed linen, cushions and rugs.</p></Editorial>
      </div></div></section>
    <section className="bg-forest py-24 text-center text-ivory"><Reveal className="wrap"><h2 className="text-4xl sm:text-6xl"><Words text="Every Story Opens a New Possibility." /></h2><p className="mx-auto mt-5 max-w-xl text-ivory/80">All orders are placed and paid for on the INSPIRITION Publishing store.</p><div className="mt-9"><Button to={links.allBooks}>Explore the complete collection</Button></div></Reveal></section>
    <Lightbox items={gallery} index={zoom} onChange={setZoom} />
  </>
}
