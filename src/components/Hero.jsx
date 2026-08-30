import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Play, Info } from 'lucide-react'

function NetworkBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []
    let nodes = []

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      canvas.style.width = `${canvas.offsetWidth}px`
      canvas.style.height = `${canvas.offsetHeight}px`

      const w = canvas.offsetWidth
      const h = canvas.offsetHeight

      nodes = Array.from({ length: 12 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
      }))

      particles = Array.from({ length: 30 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        targetNode: Math.floor(Math.random() * 12),
        progress: Math.random(),
        speed: 0.002 + Math.random() * 0.004,
        fromNode: Math.floor(Math.random() * 12),
      }))
    }

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      nodes.forEach((node, i) => {
        nodes.forEach((other, j) => {
          if (j <= i) return
          const dist = Math.hypot(node.x - other.x, node.y - other.y)
          if (dist < 200) {
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.08 * (1 - dist / 200)})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        })

        ctx.beginPath()
        ctx.arc(node.x, node.y, 3, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(56, 189, 248, 0.4)'
        ctx.fill()
      })

      particles.forEach((p) => {
        p.progress += p.speed
        if (p.progress >= 1) {
          p.progress = 0
          p.fromNode = p.targetNode
          p.targetNode = Math.floor(Math.random() * nodes.length)
        }

        const from = nodes[p.fromNode]
        const to = nodes[p.targetNode]
        if (!from || !to) return

        const x = from.x + (to.x - from.x) * p.progress
        const y = from.y + (to.y - from.y) * p.progress

        ctx.beginPath()
        ctx.arc(x, y, 2, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(129, 140, 248, 0.8)'
        ctx.fill()

        ctx.shadowBlur = 8
        ctx.shadowColor = 'rgba(56, 189, 248, 0.6)'
      })
      ctx.shadowBlur = 0

      animationId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-60"
      aria-hidden="true"
    />
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-darker via-cyber-dark to-cyber-dark" />
      <NetworkBackground />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyber-border bg-cyber-card/50 text-xs text-cyber-glow mb-8 backdrop-blur-sm"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
          Educational Network Simulation
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="text-white glow-text">INVISIBLE</span>
          <span className="text-cyber-glow glow-text">NET</span>
        </motion.h1>

        <motion.p
          className="text-xl sm:text-2xl text-cyber-glow/80 font-medium mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          See the journey your data takes.
        </motion.p>

        <motion.p
          className="text-base sm:text-lg text-cyber-muted max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Every click starts an invisible journey. Watch your data move through routers,
          networks, and servers before the response reaches you.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href="#simulation"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-cyber-glow text-cyber-darker font-semibold rounded-xl hover:bg-sky-300 transition-all duration-200 shadow-lg shadow-cyber-glow/25 hover:shadow-cyber-glow/40 btn-animate"
          >
            <Play className="w-5 h-5" />
            Explore the Journey
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-cyber-border text-cyber-text font-semibold rounded-xl hover:border-cyber-glow/50 hover:text-cyber-glow transition-all duration-200 backdrop-blur-sm hover-lift"
          >
            <Info className="w-5 h-5" />
            How It Works
          </a>
        </motion.div>

        <motion.div
          className="mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <ArrowDown className="w-6 h-6 mx-auto text-cyber-muted animate-bounce" />
        </motion.div>
      </div>
    </section>
  )
}
