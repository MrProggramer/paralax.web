import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Rocket, Sparkles, Zap, Star } from 'lucide-react'

const buttons = [
  { icon: Rocket, text: "Launch", color: "from-purple-500 to-pink-500" },
  { icon: Sparkles, text: "Magic", color: "from-blue-500 to-cyan-500" },
  { icon: Zap, text: "Power", color: "from-yellow-500 to-orange-500" },
  { icon: Star, text: "Star", color: "from-pink-500 to-red-500" },
]

function MagneticButton({ icon: Icon, text, color }: { icon: any, text: string, color: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setPosition({ x: x * 0.3, y: y * 0.3 })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="relative"
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`relative px-12 py-8 bg-gradient-to-r ${color} rounded-full font-black text-3xl text-white shadow-2xl overflow-hidden group`}
      >
        <span className="relative z-10 flex items-center gap-4">
          <Icon className="w-10 h-10" />
          {text}
        </span>
        <motion.div
          className="absolute inset-0 bg-white/20"
          initial={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 2, opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{ borderRadius: '50%' }}
        />
      </motion.button>
    </motion.div>
  )
}

export function MagneticButtons() {
  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center mb-12 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
        >
          Botones Magnéticos
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl text-center text-gray-400 mb-20"
        >
          Mueve el mouse cerca de los botones • Efecto magnético
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {buttons.map((button, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", bounce: 0.5 }}
            >
              <MagneticButton {...button} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

