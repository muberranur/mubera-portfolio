import Navbar from './components/Navbar'
import Home from './sections/Home'
import About from './sections/About'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Footer from './sections/Footer'

import './App.css'

function App() {
  return (
    <div className="portfolio">
      <Navbar />

      <main>
        <section id="home">
          <Home />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="experience">
          <Experience />
        </section>

        <section id="education">
          <Education />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="projects">
          <Projects />
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App