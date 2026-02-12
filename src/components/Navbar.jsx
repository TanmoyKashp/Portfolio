import { useState, useEffect } from "react"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLink =
    "relative text-[var(--text-muted)] hover:text-[var(--text-primary)] transition duration-300"

  const underline =
    "after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-[var(--accent)] after:transition-all after:duration-300 group-hover:after:w-full"

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-slate-200"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-5 flex justify-between items-center">

        {/* Brand */}
        <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
          Tanmoy <span className="text-[var(--accent)]">Kashyap</span>
        </h1>

        {/* Navigation */}
        <div className="space-x-10 text-sm hidden md:flex">

          <a href="#focus" className={`group ${navLink}`}>
            <span className={underline}>Focus</span>
          </a>

          <a href="#projects" className={`group ${navLink}`}>
            <span className={underline}>Projects</span>
          </a>

          <a href="#leadership" className={`group ${navLink}`}>
            <span className={underline}>Leadership</span>
          </a>

          <a href="#contact" className={`group ${navLink}`}>
            <span className={underline}>Contact</span>
          </a>

        </div>
      </div>
    </nav>
  )
}
