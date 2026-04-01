const navLinks = [
  { label: "About",    href: "#about"    },
  { label: "Skills",   href: "#skills"   },
  { label: "Projects", href: "#projects" },
  { label: "Contact",  href: "#contact"  },
]

export default function Footer() {
  return (
    <footer className="relative py-12 px-6 md:px-14 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Brand */}
        <div className="flex items-center gap-2">
          <span
            className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
          >
            M
          </span>
          <span className="text-sm font-medium text-gray-400">
            Mahtab Yasin
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
          {navLinks.map(l => (
            <a key={l.label} href={l.href} className="text-xs text-gray-600 hover:text-gray-300 transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        {/* Copy */}
        <p className="text-xs text-gray-700 font-mono">
          © {new Date().getFullYear()} · Built with React & Three.js ✦
        </p>

      </div>
    </footer>
  )
}
