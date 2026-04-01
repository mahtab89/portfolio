import { useEffect, useRef, useState } from "react"
import gsap from "gsap"

const links = [
  { label: "About",    href: "#about"    },
  { label: "Skills",   href: "#skills"   },
  { label: "Projects", href: "#projects" },
  { label: "Contact",  href: "#contact"  },
]

export default function Navbar() {
  const navRef   = useRef()
  const [scrolled, setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.4, ease: "power3.out" }
    )
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      style={{ opacity: 0 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/50 backdrop-blur-2xl border-b border-white/[0.05] shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">

        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
            style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}
          >
            M
          </span>
          <span className="font-semibold tracking-tight">
            Mahtab<span className="text-indigo-400">.</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              className="nav-link text-sm text-gray-400 hover:text-white transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300"
          style={{
            borderColor: "rgba(99,102,241,0.4)",
            color: "#a5b4fc",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "rgba(99,102,241,0.1)"
            e.currentTarget.style.borderColor = "rgba(99,102,241,0.7)"
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = ""
            e.currentTarget.style.borderColor = "rgba(99,102,241,0.4)"
          }}
        >
          Hire Me ✦
        </a>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8"
          aria-label="Toggle menu"
        >
          <span className={`block h-px w-full bg-gray-300 transition-all duration-300 origin-center ${mobileOpen ? "rotate-45 translate-y-[5px]" : ""}`} />
          <span className={`block h-px bg-gray-300 transition-all duration-300 ${mobileOpen ? "opacity-0 w-0" : "w-full"}`} />
          <span className={`block h-px w-full bg-gray-300 transition-all duration-300 origin-center ${mobileOpen ? "-rotate-45 -translate-y-[5px]" : ""}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${mobileOpen ? "max-h-80" : "max-h-0"}`}>
        <div className="bg-black/90 backdrop-blur-2xl border-t border-white/5 px-6 py-6 flex flex-col gap-5">
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="text-gray-300 hover:text-white text-base transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-1 px-5 py-2.5 rounded-full text-sm font-medium border border-indigo-500/40 text-indigo-300 text-center"
          >
            Hire Me ✦
          </a>
        </div>
      </div>
    </nav>
  )
}
