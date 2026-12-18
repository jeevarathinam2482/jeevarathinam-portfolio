import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Ventures from './components/Ventures.jsx'
import Projects from './components/Projects.jsx'
import Education from './components/Education.jsx'
import Roadmap from './components/Roadmap.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Ventures />
        <Projects />
        <Education />
        <Roadmap />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
