import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import CoreFocus from "./components/CoreFocus"
import Projects from "./components/Projects"
import Leadership from "./components/Leadership"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import ScrollProgress from "./components/ScrollProgress"



export default function App() {
  return (
    <div className="max-w-7xl mx-auto">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <CoreFocus />
      <Projects />
      <Leadership />
      <Contact />
      <Footer />
    </div>
  )
}




