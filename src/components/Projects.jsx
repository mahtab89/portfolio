import { useRef } from "react"
import { motion, useInView } from "framer-motion"

// Real projects from GitHub + mentioned projects from bio
const projects = [
  {
    id: 1,
    title: "Task Manager App",
    desc: "A full-featured task management web app built with JavaScript. Create, track, and organise your tasks with a clean minimal interface.",
    tags: ["JavaScript", "HTML", "CSS"],
    grad: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    accent: "#6366f1",
    emoji: "✅",
    links: { github: "https://github.com/mahtab89/task-manager-app", live: "#" },
  },
  {
    id: 2,
    title: "Task Tracker CLI",
    desc: "A command-line interface to track what you need to do, what you have done, and what you're currently working on. Built for efficiency.",
    tags: ["CLI", "Shell", "Productivity"],
    grad: "linear-gradient(135deg, #22d3ee, #3b82f6)",
    accent: "#22d3ee",
    emoji: "📋",
    links: { github: "https://github.com/mahtab89/Task-Tracker", live: "#" },
  },
  {
    id: 3,
    title: "GitHub User Activity",
    desc: "A CLI tool to fetch and display the recent activity of any GitHub user directly in your terminal, using the GitHub Events API.",
    tags: ["Java", "GitHub API", "CLI"],
    grad: "linear-gradient(135deg, #8b5cf6, #ec4899)",
    accent: "#8b5cf6",
    emoji: "📡",
    links: { github: "https://github.com/mahtab89/GitHub-User-Activity", live: "#" },
  },
  {
    id: 4,
    title: "Unit Converter",
    desc: "A clean web app that converts between length, weight, volume, area, temperature, and more. Built with a focus on simplicity.",
    tags: ["CSS", "HTML", "JavaScript"],
    grad: "linear-gradient(135deg, #ec4899, #f43f5e)",
    accent: "#ec4899",
    emoji: "🔄",
    links: { github: "https://github.com/mahtab89/Unit-Converter", live: "#" },
  },
  {
    id: 5,
    title: "Password Manager",
    desc: "A mobile password manager app with biometric authentication (fingerprint/face ID), secure local storage, and a minimal UI.",
    tags: ["React Native", "Biometrics", "Mobile"],
    grad: "linear-gradient(135deg, #f59e0b, #ef4444)",
    accent: "#f59e0b",
    emoji: "🔐",
    links: { github: "https://github.com/mahtab89", live: "#" },
  },
  {
    id: 6,
    title: "Movie Explorer App",
    desc: "A movie discovery app powered by a public movie API with intelligent caching for fast load times and an intuitive browsing experience.",
    tags: ["React Native", "REST API", "Caching"],
    grad: "linear-gradient(135deg, #10b981, #22d3ee)",
    accent: "#10b981",
    emoji: "🎬",
    links: { github: "https://github.com/mahtab89", live: "#" },
  },
]

function ProjectCard({ project, index }) {
  const ref    = useRef()
  const inView = useInView(ref, { once: true, margin: "-60px" })

  const onMouseMove = (e) => {
    const card = e.currentTarget
    const rect  = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width  - 0.5
    const y = (e.clientY - rect.top)  / rect.height - 0.5
    card.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(8px)`
    card.style.boxShadow = `0 20px 60px ${project.accent}28`
  }
  const onMouseLeave = (e) => {
    e.currentTarget.style.transform = ""
    e.currentTarget.style.boxShadow = ""
  }

  return (
    <motion.div
      ref={ref}
      initial={{ y: 60, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="project-card glass-card shine rounded-2xl overflow-hidden cursor-default group"
    >
      {/* Gradient preview */}
      <div className="h-36 flex items-center justify-center relative overflow-hidden" style={{ background: project.grad }}>
        <motion.span
          className="text-5xl"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {project.emoji}
        </motion.span>
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: "rgba(0,0,0,0.2)" }} />
        <span className="absolute top-3 right-3 font-mono text-[10px] text-white/50">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-bold text-lg mb-2 group-hover:text-white transition-colors">{project.title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-5">{project.desc}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map(tag => (
            <span key={tag} className="px-2.5 py-1 rounded-md text-[11px] font-mono"
              style={{ background: `${project.accent}15`, color: project.accent }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <a href={project.links.github} target="_blank" rel="noopener noreferrer"
            className="flex-1 py-2 rounded-lg text-center text-xs font-semibold transition-all duration-200"
            style={{ background: `${project.accent}20`, color: project.accent }}
            onMouseEnter={e => e.currentTarget.style.background = `${project.accent}35`}
            onMouseLeave={e => e.currentTarget.style.background = `${project.accent}20`}
          >
            GitHub ↗
          </a>
          {project.links.live !== "#" && (
            <a href={project.links.live} target="_blank" rel="noopener noreferrer"
              className="flex-1 py-2 rounded-lg text-center text-xs font-semibold border transition-all duration-200 text-gray-400 hover:text-white"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}
            >
              Live Demo ⊕
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const titleRef = useRef()
  const inView   = useInView(titleRef, { once: true, margin: "-80px" })

  return (
    <section id="projects" className="relative py-32 px-6 md:px-14 overflow-hidden">

      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[140px] opacity-10 pointer-events-none"
        style={{ background: "#8b5cf6" }} />

      <div className="max-w-7xl mx-auto relative z-10">

        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-tag mb-3">What I've Built</p>
          <h2 className="text-5xl md:text-6xl font-bold">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-500 text-sm mt-4 max-w-md mx-auto">
            Real projects from my GitHub — practical builds that solve real problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <a
            href="https://github.com/mahtab89"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-medium border text-gray-400 hover:text-white transition-all duration-300 hover:bg-white/5"
            style={{ borderColor: "rgba(255,255,255,0.08)" }}
          >
            View all on GitHub →
          </a>
        </motion.div>

      </div>
    </section>
  )
}
