import { motion } from 'framer-motion'
import { useMousePosition } from '../hooks/useMousePosition'

export function BlobMorph() {
  const mouse = useMousePosition()

  const blob1X = mouse.x / 20
  const blob1Y = mouse.y / 20
  const blob2X = -mouse.x / 30
  const blob2Y = -mouse.y / 30

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center mb-20 relative z-10"
        >
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Blob Morph
          </span>
        </motion.h2>

        <div className="relative h-[600px] flex items-center justify-center">
          {/* Animated blobs */}
          <motion.div
            animate={{
              x: blob1X,
              y: blob1Y,
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              scale: { duration: 4, repeat: Infinity },
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            }}
            className="absolute w-96 h-96 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-3xl opacity-60"
            style={{
              borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
            }}
          />

          <motion.div
            animate={{
              x: blob2X,
              y: blob2Y,
              scale: [1, 1.3, 1],
              rotate: [360, 180, 0],
            }}
            transition={{
              scale: { duration: 5, repeat: Infinity },
              rotate: { duration: 15, repeat: Infinity, ease: "linear" },
            }}
            className="absolute w-80 h-80 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-3xl opacity-60"
            style={{
              borderRadius: '70% 30% 30% 70% / 70% 70% 30% 30%',
            }}
          />

          <motion.div
            animate={{
              x: blob1Y / 2,
              y: blob2X / 2,
              scale: [1, 1.4, 1],
              rotate: [0, -180, -360],
            }}
            transition={{
              scale: { duration: 6, repeat: Infinity },
              rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            }}
            className="absolute w-72 h-72 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full blur-3xl opacity-60"
            style={{
              borderRadius: '50% 50% 30% 70% / 50% 70% 30% 50%',
            }}
          />

          {/* Center content */}
          <div className="relative z-10 text-center">
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-7xl md:text-9xl font-black bg-gradient-to-r from-white to-white/50 bg-clip-text text-transparent"
            >
              MORPH
            </motion.div>
            <p className="text-2xl text-white/70 mt-6">
              Los blobs siguen tu mouse
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

