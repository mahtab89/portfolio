import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import AboutScene from "../scenes/AboutScene"

const stats = [
  { value: "1st", label: "Year B.Tech Student" },
  { value: "6+",  label: "GitHub Projects"     },
  { value: "5+",  label: "Technologies"        },
  { value: "∞",   label: "Curiosity"           },
]

const tags = [
  "React", "Vite", "Tailwind CSS", "JavaScript",
  "React Native", "Kotlin", "Three.js", "GSAP",
  "Python", "Figma", "Spline", "HTML/CSS",
]

const highlights = [
  "⚡ Building web apps with React, Vite & Tailwind CSS",
  "⚡ Developing Android apps with React Native & Kotlin",
  "⚡ Crafting interactive 3D experiences with Spline & Three.js",
  "⚡ Passionate about clean UI/UX and minimal design",
]

const fadeUp   = { hidden: { y: 40, opacity: 0 }, show: { y: 0, opacity: 1 } }
const fadeLeft = { hidden: { x: -60, opacity: 0 }, show: { x: 0, opacity: 1 } }
const fadeRight= { hidden: { x:  60, opacity: 0 }, show: { x: 0, opacity: 1 } }
const stagger  = { show: { transition: { staggerChildren: 0.08 } } }

export default function About() {
  const secRef   = useRef()
  const statsRef = useRef()
  const inView   = useInView(secRef,   { once: true, margin: "-80px" })
  const statView = useInView(statsRef, { once: true, margin: "-80px" })

  return (
    <section id="about" ref={secRef} className="relative py-32 px-6 md:px-14 overflow-hidden">

      {/* Subtle glow */}
      <div className="absolute left-1/4 top-1/2 w-96 h-96 rounded-full pointer-events-none -translate-y-1/2 blur-[120px] opacity-10"
        style={{ background: "#6366f1" }} />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial="hidden" animate={inView ? "show" : "hidden"}
          variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
        >
          <p className="section-tag mb-3">Who I Am</p>
          <h2 className="text-5xl md:text-6xl font-bold">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        {/* Two column */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">

          {/* LEFT */}
          <motion.div
            initial="hidden" animate={inView ? "show" : "hidden"}
            variants={{ ...fadeLeft, show: { ...fadeLeft.show, transition: { duration: 0.8, ease: "easeOut" } } }}
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Hey! I'm <span className="text-white font-semibold">Mahtab Yasin</span>, a first-year
              B.Tech student in <span className="text-indigo-400">Computer Science Engineering (AI&nbsp;&amp;&nbsp;ML)</span>{" "}
              at GITA Autonomous College, Bhubaneswar.
            </p>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              I'm a beginner developer who loves building practical, real-world projects. I enjoy
              working with JavaScript (React, Vite, Tailwind CSS), React Native, and Kotlin.
              I'm particularly interested in UI/UX design, interactive web experiences, and 3D
              portfolio development using tools like Spline. I prefer clean, minimal setups and
              focus on simple, efficient implementations while constantly levelling up.
            </p>

            <motion.ul className="space-y-2.5" variants={stagger} initial="hidden" animate={inView ? "show" : "hidden"}>
              {highlights.map(h => (
                <motion.li key={h} variants={fadeUp} transition={{ duration: 0.5 }} className="text-gray-400 text-sm">
                  {h}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* RIGHT — 3D */}
          <motion.div
            className="relative h-80 md:h-96"
            initial="hidden" animate={inView ? "show" : "hidden"}
            variants={{ ...fadeRight, show: { ...fadeRight.show, transition: { duration: 0.8, ease: "easeOut", delay: 0.2 } } }}
          >
            <div className="absolute inset-0 rounded-2xl"
              style={{ background: "radial-gradient(circle, rgba(99,102,241,0.12), transparent 70%)" }} />
            <div className="relative h-full rounded-2xl overflow-hidden glass-card">
              <AboutScene />
            </div>
            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-4 -left-4 glass-card rounded-xl px-4 py-3 text-sm"
              animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="text-indigo-400 font-mono text-xs">Currently studying @</span>
              <div className="text-white font-semibold text-xs mt-0.5">GITA Autonomous College</div>
            </motion.div>
          </motion.div>

        </div>

        {/* Stats */}
        <motion.div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial="hidden" animate={statView ? "show" : "hidden"}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          {stats.map(s => (
            <motion.div
              key={s.label}
              variants={{ hidden: { y: 30, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.5 } } }}
              className="glass-card shine rounded-2xl p-6 text-center"
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="text-4xl font-bold gradient-text mb-1">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech tags */}
        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-2.5"
          initial="hidden" animate={statView ? "show" : "hidden"}
          variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } } }}
        >
          {tags.map(tag => (
            <motion.span
              key={tag}
              variants={{ hidden: { scale: 0.8, opacity: 0 }, show: { scale: 1, opacity: 1 } }}
              whileHover={{ y: -3, scale: 1.05 }}
              className="px-4 py-1.5 rounded-full text-xs font-mono border cursor-default transition-colors duration-200"
              style={{ borderColor: "rgba(255,255,255,0.08)", color: "#94a3b8", background: "rgba(255,255,255,0.02)" }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(99,102,241,0.4)"
                e.currentTarget.style.color = "#a5b4fc"
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"
                e.currentTarget.style.color = "#94a3b8"
              }}
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
