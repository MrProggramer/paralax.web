import { motion } from 'framer-motion'
import { useMousePosition } from '../hooks/useMousePosition'

export function GradientMesh() {
  const mouse = useMousePosition()
  
  const gradientX = (mouse.x / window.innerWidth) * 100
  const gradientY = (mouse.y / window.innerHeight) * 100

  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center mb-20 relative z-10"
        >
          <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Interactive Gradient Mesh
          </span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-[700px] rounded-3xl overflow-hidden"
        >
          <div
            className="absolute inset-0 transition-all duration-300 ease-out"
            style={{
              background: `
                radial-gradient(circle at ${gradientX}% ${gradientY}%, 
                  rgba(168, 85, 247, 0.8) 0%, 
                  transparent 50%),
                radial-gradient(circle at ${100 - gradientX}% ${100 - gradientY}%, 
                  rgba(59, 130, 246, 0.8) 0%, 
                  transparent 50%),
                radial-gradient(circle at ${gradientY}% ${gradientX}%, 
                  rgba(236, 72, 153, 0.8) 0%, 
                  transparent 50%),
                radial-gradient(circle at ${100 - gradientY}% ${100 - gradientX}%, 
                  rgba(6, 182, 212, 0.8) 0%, 
                  transparent 50%),
                linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)
              `,
            }}
          />

          {/* Mesh grid overlay */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(20)].map((_, i) => (
              <div
                key={`h-${i}`}
                className="absolute w-full h-px bg-white"
                style={{ top: `${(i + 1) * 5}%` }}
              />
            ))}
            {[...Array(20)].map((_, i) => (
              <div
                key={`v-${i}`}
                className="absolute h-full w-px bg-white"
                style={{ left: `${(i + 1) * 5}%` }}
              />
            ))}
          </div>

          {/* Center content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-7xl md:text-9xl font-black text-white mb-6"
              >
                MESH
              </motion.div>
              <p className="text-2xl text-white/90">
                Mueve el mouse para cambiar el gradiente
              </p>
              <div className="mt-8 flex gap-4 justify-center flex-wrap">
                <div className="px-6 py-3 bg-purple-500/30 backdrop-blur-sm rounded-full border border-purple-500/50">
                  X: {Math.round(gradientX)}%
                </div>
                <div className="px-6 py-3 bg-blue-500/30 backdrop-blur-sm rounded-full border border-blue-500/50">
                  Y: {Math.round(gradientY)}%
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl text-center text-gray-400 mt-12"
        >
          4 gradientes radiales que siguen tu mouse
        </motion.p>
      </div>
    </section>
  )
}

