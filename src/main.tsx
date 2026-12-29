import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-500.css'
import './index.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Books from './pages/Books'
import SpeakingHouse from './pages/SpeakingHouse'

function Page({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  useEffect(() => { document.title = title; document.querySelector('meta[name=description]')?.setAttribute('content', description) }, [title, description])
  return <>{children}</>
}
const Router = import.meta.env.MODE === 'single' ? MemoryRouter : BrowserRouter
const home = <Page title="INSPIRITION · Dr Isabel Aimee Berkeley" description="Art, education, music and publishing from Dr Isabel Aimee Berkeley, founder of INSPIRITION."><Home /></Page>
createRoot(document.getElementById('root')!).render(<StrictMode><MotionConfig reducedMotion="user"><Router><Layout><Routes>
  <Route path="/" element={home} />
  <Route path="/about" element={<Page title="About Dr Isabel Aimee Berkeley · INSPIRITION" description="Meet Dr Isabel Aimee Berkeley: artist, author, educator and creative explorer."><About /></Page>} />
  <Route path="/books" element={<Page title="Books & Publishing · INSPIRITION" description="Books for children and parents from INSPIRITION Publishing."><Books /></Page>} />
  <Route path="/speaking-house" element={<Page title="The Speaking House · INSPIRITION" description="Learning through nature, curiosity and play, alongside Dr Isabel's music, podcasts and conversations."><SpeakingHouse /></Page>} />
  <Route path="*" element={home} />
</Routes></Layout></Router></MotionConfig></StrictMode>)
