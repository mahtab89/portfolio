import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import SkillsScene from "../scenes/SkillsScene"

const categories = [
  {
    title: "Web Development", icon: "⚛", color: "#6366f1",
    skills: [
      { name: "React / Vite",        level: 72 },
      { name: "JavaScript (ES6+)",   level: 70 },
      { name: "Tailwind CSS",        level: 78 },
      { name: "HTML & CSS",          level: 85 },
    ],
  },
  {
    title: "Mobile Development", icon: "📱", color: "#22d3ee",
    skills: [
      { name: "React Native",        level: 60 },
      { name: "Kotlin (Android)",    level: 55 },
      { name: "Expo",                level: 58 },
      { name: "Biometric Auth APIs", level: 52 },
    ],
  },
  {
    title: "3D & Creative", icon: "🎨", color: "#8b5cf6",
    skills: [
      { name: "Spline 3D",           level: 60 },
      { name: "Three.js / R3F",      level: 45 },
      { name: "GSAP / Framer Motion",level: 55 },
      { name: "Figma / UI Design",   level: 65 },
    ],
  },
  {
    title: "Tools & Others", icon: "🛠", color: "#ec4899",
    skills: [
      { name: "Git & GitHub",        level: 75 },
      { name: "REST APIs",           level: 68 },
      { name: "CLI / Shell",         level: 62 },
      { name: "Java",                level: 50 },
    ],
  },
]

function SkillBar({ name, level, color }) {
  const ref    = useRef()
  const inView = useInView(ref, { once: true, margin: "-40px" })

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-gray-300">{name}</span>
        <span className="font-mono text-[11px] text-gray-500">{level}%</span>
      </div>
      <div className="h-[3px] rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}90)` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const titleRef = useRef()
  const inView   = useInView(titleRef, { once: true, margin: "-80px" })

  return (
    <section id="skills" className="relative py-32 px-6 md:px-14 overflow-hidden">

      {/* 3D Background */}
      <div className="absolute right-0 top-0 w-1/2 h-full pointer-events-none opacity-25">
        <SkillsScene />
      </div>
      <div className="absolute right-0 top-0 w-1/3 h-full pointer-events-none"
        style={{ background: "linear-gradient(to right, transparent, #050816 90%)" }} />

      <div className="max-w-7xl mx-auto relative z-10">

        <motion.div
          ref={titleRef}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-tag mb-3">What I Know</p>
          <h2 className="text-5xl md:text-6xl font-bold">
            Skills &amp; <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-gray-600 text-sm mt-3 font-mono">// beginner, but growing fast 🚀</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              className="glass-card shine rounded-2xl p-8"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center gap-3 mb-7">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="font-semibold text-base">{cat.title}</h3>
                <motion.div
                  className="ml-auto w-2 h-2 rounded-full"
                  style={{ background: cat.color }}
                  animate={{ boxShadow: [`0 0 4px ${cat.color}`, `0 0 12px ${cat.color}`, `0 0 4px ${cat.color}`] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              {cat.skills.map(s => (
                <SkillBar key={s.name} name={s.name} level={s.level} color={cat.color} />
              ))}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
