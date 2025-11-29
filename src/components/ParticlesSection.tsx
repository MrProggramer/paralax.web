import { motion } from 'framer-motion'
import { ParticlesBackground } from './ParticlesBackground'

export function ParticlesSection() {
  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center mb-12 relative z-10"
        >
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Particles Network
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl text-center text-gray-400 mb-12 relative z-10"
        >
          Click para agregar • Hover para repeler • 80 partículas conectadas
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-[700px] rounded-3xl overflow-hidden border border-white/10 bg-black/50 backdrop-blur-sm"
        >
          <ParticlesBackground />
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-6xl md:text-8xl font-black bg-gradient-to-r from-white/50 to-white/20 bg-clip-text text-transparent mb-4"
              >
                INTERACTIVO
              </motion.div>
              <p className="text-xl text-white/50">
                Prueba hacer click o mover el mouse
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

