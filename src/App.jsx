import Nav from './components/Nav'
import Hero from './components/Hero'
import LogoStrip from './components/LogoStrip'
import Pillars from './components/Pillars'
import Experience from './components/Experience'
import Stats from './components/Stats'
import Highlights from './components/Highlights'
import Achievement from './components/Achievement'
import Credentials from './components/Credentials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="font-body">
      <Nav />
      <Hero />
      <LogoStrip />
      <Pillars />
      <Experience />
      <Stats />
      <Highlights />
      <Achievement />
      <Credentials />
      <Contact />
      <Footer />
    </div>
  )
}
