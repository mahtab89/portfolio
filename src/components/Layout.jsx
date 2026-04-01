import ParticlesBackground from "./ParticlesBackground"
import ScrollProgress      from "./ScrollProgress"
import CustomCursor        from "./CustomCursor"

export default function Layout({ children }) {
  return (
    <div className="relative min-h-screen" style={{ background: "#050816", color: "#e2e8f0" }}>
      <CustomCursor />

      {/* Grain / noise overlay */}
      <div className="noise" />

      {/* Animated particle field (fixed, behind everything) */}
      <ParticlesBackground />

      <div className="relative z-10">
        <ScrollProgress />
        {children}
      </div>
    </div>
  )
}
