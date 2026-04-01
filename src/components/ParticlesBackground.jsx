import { useEffect, useRef } from "react"

export default function ParticlesBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext("2d")

    // Palette to match the portfolio theme
    const palette = [
      "rgba(99,102,241,",    // indigo
      "rgba(139,92,246,",    // violet
      "rgba(34,211,238,",    // cyan
      "rgba(255,255,255,",   // white
    ]

    let particles = []
    let mouse = { x: null, y: null }
    const COUNT = 80

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY })

    for (let i = 0; i < COUNT; i++) {
      const col = palette[Math.floor(Math.random() * palette.length)]
      particles.push({
        x:    Math.random() * window.innerWidth,
        y:    Math.random() * window.innerHeight,
        vx:   (Math.random() - 0.5) * 0.45,
        vy:   (Math.random() - 0.5) * 0.45,
        size: Math.random() * 1.6 + 0.6,
        col,
      })
    }

    let raf
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        // Gentle mouse repulsion
        if (mouse.x !== null) {
          const dx   = p.x - mouse.x
          const dy   = p.y - mouse.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100) {
            p.x += dx * 0.025
            p.y += dy * 0.025
          }
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.col + "0.65)"
        ctx.fill()
      })

      // Draw connections
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx   = particles[a].x - particles[b].x
          const dy   = particles[a].y - particles[b].y
          const dist = dx * dx + dy * dy
          if (dist < 10000) {
            const alpha = 1 - dist / 10000
            ctx.beginPath()
            ctx.strokeStyle = `rgba(99,102,241,${alpha * 0.06})`
            ctx.lineWidth = 1
            ctx.moveTo(particles[a].x, particles[a].y)
            ctx.lineTo(particles[b].x, particles[b].y)
            ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(animate)
    }

    animate()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  )
}
