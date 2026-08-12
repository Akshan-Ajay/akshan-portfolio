import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Workflow from './components/Workflow.jsx'
import Projects from './components/Projects.jsx'
import CurrentProject from './components/CurrentProject.jsx'
import Research from './components/Research.jsx'
import Skills from './components/Skills.jsx'
import Timeline from './components/Timeline.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <About />
        <Workflow />
        <Projects />
        <CurrentProject />
        <Research />
        <Skills />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
