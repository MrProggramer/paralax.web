import { motion } from 'framer-motion'

export function SVGPathDraw() {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
    }
  }

  const drawTransition = {
    pathLength: { duration: 3 },
    opacity: { duration: 0.5 }
  }

  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center mb-20 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
        >
          SVG Path Drawing
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Drawing 1 - Circle with pattern */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 flex items-center justify-center"
          >
            <svg width="300" height="300" viewBox="0 0 300 300">
              <motion.circle
                cx="150"
                cy="150"
                r="120"
                stroke="url(#gradient1)"
                strokeWidth="8"
                fill="none"
                variants={draw}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={drawTransition}
              />
              <motion.path
                d="M 150 30 Q 270 150 150 270 Q 30 150 150 30"
                stroke="url(#gradient2)"
                strokeWidth="6"
                fill="none"
                variants={draw}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ ...drawTransition, delay: 0.5 }}
              />
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Drawing 2 - Star */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="aspect-square bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 flex items-center justify-center"
          >
            <svg width="300" height="300" viewBox="0 0 300 300">
              <motion.path
                d="M 150 20 L 180 120 L 280 120 L 200 180 L 230 280 L 150 220 L 70 280 L 100 180 L 20 120 L 120 120 Z"
                stroke="url(#gradient3)"
                strokeWidth="8"
                fill="none"
                variants={draw}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={drawTransition}
              />
              <defs>
                <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Drawing 3 - Infinity */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="aspect-square bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 flex items-center justify-center"
          >
            <svg width="300" height="300" viewBox="0 0 300 300">
              <motion.path
                d="M 75 150 Q 75 100 100 100 Q 125 100 125 125 Q 125 150 150 150 Q 175 150 175 125 Q 175 100 200 100 Q 225 100 225 150 Q 225 200 200 200 Q 175 200 175 175 Q 175 150 150 150 Q 125 150 125 175 Q 125 200 100 200 Q 75 200 75 150"
                stroke="url(#gradient4)"
                strokeWidth="8"
                fill="none"
                variants={draw}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={drawTransition}
              />
              <defs>
                <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Drawing 4 - Heart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="aspect-square bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 flex items-center justify-center"
          >
            <svg width="300" height="300" viewBox="0 0 300 300">
              <motion.path
                d="M 150 260 C 70 200 20 150 20 100 C 20 50 60 20 100 20 C 120 20 140 30 150 50 C 160 30 180 20 200 20 C 240 20 280 50 280 100 C 280 150 230 200 150 260 Z"
                stroke="url(#gradient5)"
                strokeWidth="8"
                fill="none"
                variants={draw}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={drawTransition}
              />
              <defs>
                <linearGradient id="gradient5" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl text-center text-gray-400 mt-12"
        >
          SVG paths que se dibujan al entrar en viewport
        </motion.p>
      </div>
    </section>
  )
}

