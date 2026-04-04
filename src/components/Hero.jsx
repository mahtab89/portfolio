import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import HeroScene from "../scenes/HeroScene"

const roles = [
  "Creative Developer",
  "React & Vite Builder",
  "React Native Dev",
  "UI/UX Enthusiast",
  "3D Web Explorer",
]

const socials = [
  { label: "GH", title: "GitHub",   href: "https://github.com/mahtab89" },
  { label: "LI", title: "LinkedIn", href: "#" },
  { label: "TW", title: "Twitter",  href: "#" },
]

export default function Hero() {
  const [idx, setIdx]         = useState(0)
  const [text, setText]       = useState("")
  const [deleting, setDeleting] = useState(false)

  /* Typing animation */
  useEffect(() => {
    const current = roles[idx]
    let t
    if (!deleting) {
      if (text.length < current.length) {
        t = setTimeout(() => setText(current.slice(0, text.length + 1)), 75)
      } else {
        t = setTimeout(() => setDeleting(true), 2200)
      }
    } else {
      if (text.length > 0) {
        t = setTimeout(() => setText(current.slice(0, text.length - 1)), 38)
      } else {
        setDeleting(false)
        setIdx((i) => (i + 1) % roles.length)
      }
    }
    return () => clearTimeout(t)
  }, [text, deleting, idx])

  return (
    <section id="hero" className="relative h-screen flex items-center overflow-hidden bg-hero">

      {/* 3D Canvas */}
      <div className="absolute inset-0 pointer-events-none">
        <HeroScene />
      </div>

      {/* Readability gradient */}
      <div className="absolute inset-y-0 left-0 w-3/4 pointer-events-none"
        style={{ background: "linear-gradient(to right, rgba(5,8,22,0.9) 40%, rgba(5,8,22,0.3) 80%, transparent)" }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-14 w-full pt-16">
        <div className="max-w-xl">

          {/* Tag */}
          <motion.p
            className="section-tag mb-7 flex items-center gap-3"
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <span className="w-8 h-px" style={{ background: "#22d3ee" }} />
            Hello, World! 👋
          </motion.p>

          {/* Name */}
          <motion.h1
            style={{ lineHeight: "0.92" }}
            className="text-7xl md:text-8xl font-bold tracking-tight mb-6"
            initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Mahtab<br />
            <span className="gradient-text">Yasin</span>
          </motion.h1>

          {/* Typing */}
          <motion.div
            className="flex items-center gap-1 text-lg md:text-xl text-gray-400 mb-6 h-7"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <span className="font-mono text-cyan-400 mr-1">&gt;</span>
            <span className="font-mono">{text}</span>
            <span className="w-0.5 h-5 bg-indigo-400 animate-pulse ml-0.5 rounded" />
          </motion.div>

          {/* Bio */}
          <motion.p
            className="text-gray-500 text-sm leading-relaxed mb-9 max-w-md"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            1st-year CS (AI&nbsp;&amp;&nbsp;ML) student at GITA Autonomous College, Bhubaneswar.
            Building practical apps and exploring the creative edge of code.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-4 mb-10"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            <motion.a
              href="#projects"
              className="group px-7 py-3.5 rounded-full font-semibold text-sm text-white"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
              whileHover={{ scale: 1.04, boxShadow: "0 8px 30px rgba(99,102,241,0.4)" }}
              whileTap={{ scale: 0.97 }}
            >
              View My Work <span className="ml-1 group-hover:translate-x-1 transition-transform inline-block">→</span>
            </motion.a>
            <motion.a
              href="#about"
              className="px-7 py-3.5 rounded-full font-semibold text-sm text-gray-300 border"
              style={{ borderColor: "rgba(255,255,255,0.1)" }}
              whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.2)" }}
              whileTap={{ scale: 0.97 }}
            >
              About Me
            </motion.a>
            <motion.a
              href="/Mahtab_resume.pdf"
              download="Mahtab_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm"
              style={{ borderColor: "rgba(34,211,238,0.35)", color: "#67e8f9", border: "1px solid rgba(34,211,238,0.35)" }}
              whileHover={{ scale: 1.04, backgroundColor: "rgba(34,211,238,0.07)", borderColor: "rgba(34,211,238,0.6)" }}
              whileTap={{ scale: 0.97 }}
            >
              ↓ Download CV
            </motion.a>
          </motion.div>


          {/* Socials */}
          <motion.div
            className="flex gap-3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1.7 }}
          >
            {socials.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                title={s.title}
                className="w-9 h-9 rounded-lg border flex items-center justify-center text-[11px] font-mono text-gray-500"
                style={{ borderColor: "rgba(255,255,255,0.09)" }}
                whileHover={{ y: -3, borderColor: "rgba(99,102,241,0.5)", color: "#a5b4fc" }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {s.label}
              </motion.a>
            ))}
          </motion.div>

        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] tracking-[0.25em] text-gray-600">SCROLL</span>
          <div className="w-px h-10" style={{ background: "linear-gradient(to bottom, #475569, transparent)" }} />
        </motion.div>
      </motion.div>

    </section>
  )
}
