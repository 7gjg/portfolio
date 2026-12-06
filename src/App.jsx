import Nav from './components/Nav'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import FlowBackground from './components/FlowBackground'
import Hero from './sections/Hero'
import About from './sections/About'
import Works from './sections/Works'
import Strengths from './sections/Strengths'
import Contact from './sections/Contact'
import { useReveal, useMagnetic } from './hooks/useReveal'
import { useScrollMotion, useGlare } from './hooks/useScrollMotion'

export default function App() {
  useReveal()
  useMagnetic()
  useScrollMotion()
  useGlare()

  return (
    <>
      <FlowBackground />
      <Cursor />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Works />
        <Strengths />
        <Contact />
      </main>
    </>
  )
}
