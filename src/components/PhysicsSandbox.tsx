import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export function PhysicsSandbox() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ballsRef = useRef<Array<{
    x: number
    y: number
    vx: number
    vy: number
    radius: number
    color: string
  }>>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const colors = ['#a855f7', '#ec4899', '#3b82f6', '#06b6d4', '#f59e0b', '#10b981']
    
    // Create initial balls
    for (let i = 0; i < 15; i++) {
      ballsRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        radius: 20 + Math.random() * 30,
        color: colors[Math.floor(Math.random() * colors.length)]
      })
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ballsRef.current.forEach((ball, i) => {
        // Update position
        ball.x += ball.vx
        ball.y += ball.vy

        // Gravity
        ball.vy += 0.2

        // Bounce off walls
        if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
          ball.vx *= -0.9
          ball.x = Math.max(ball.radius, Math.min(canvas.width - ball.radius, ball.x))
        }
        if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
          ball.vy *= -0.9
          ball.y = Math.max(ball.radius, Math.min(canvas.height - ball.radius, ball.y))
        }

        // Collision with other balls
        ballsRef.current.forEach((other, j) => {
          if (i !== j) {
            const dx = other.x - ball.x
            const dy = other.y - ball.y
            const distance = Math.sqrt(dx * dx + dy * dy)
            const minDist = ball.radius + other.radius

            if (distance < minDist) {
              const angle = Math.atan2(dy, dx)
              const targetX = ball.x + Math.cos(angle) * minDist
              const targetY = ball.y + Math.sin(angle) * minDist
              const ax = (targetX - other.x) * 0.1
              const ay = (targetY - other.y) * 0.1

              ball.vx -= ax
              ball.vy -= ay
              other.vx += ax
              other.vy += ay
            }
          }
        })

        // Draw ball
        ctx.beginPath()
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2)
        ctx.fillStyle = ball.color
        ctx.fill()
        
        // Glow effect
        ctx.shadowBlur = 20
        ctx.shadowColor = ball.color
        ctx.fill()
        ctx.shadowBlur = 0
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      ballsRef.current.push({
        x,
        y: y - 50,
        vx: (Math.random() - 0.5) * 10,
        vy: -10,
        radius: 20 + Math.random() * 30,
        color: colors[Math.floor(Math.random() * colors.length)]
      })

      // Limit to 30 balls
      if (ballsRef.current.length > 30) {
        ballsRef.current.shift()
      }
    }

    canvas.addEventListener('click', handleClick)

    return () => {
      canvas.removeEventListener('click', handleClick)
    }
  }, [])

  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center mb-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
        >
          Physics Sandbox
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl text-center text-gray-400 mb-12"
        >
          Click para agregar bolas • Gravedad + Colisiones reales
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <canvas
            ref={canvasRef}
            className="w-full h-[700px] bg-black/50 backdrop-blur-xl border border-white/10 rounded-3xl cursor-pointer"
          />
        </motion.div>
      </div>
    </section>
  )
}

