import { motion } from 'framer-motion'

const buttons = [
  { text: "Liquid", gradient: "from-purple-500 to-pink-500" },
  { text: "Fluid", gradient: "from-blue-500 to-cyan-500" },
  { text: "Wave", gradient: "from-yellow-500 to-orange-500" },
  { text: "Flow", gradient: "from-green-500 to-emerald-500" },
]

export function LiquidButton() {
  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center mb-20 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
        >
          Liquid Buttons
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {buttons.map((button, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative w-full px-12 py-8 bg-gradient-to-r ${button.gradient} rounded-full font-black text-3xl text-white shadow-2xl overflow-hidden`}
              >
                <span className="relative z-10">{button.text}</span>
                
                {/* Liquid effect */}
                <motion.div
                  className="absolute inset-0"
                  style={{ 
                    background: `radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.3) 0%, transparent 50%)`,
                  }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Waves */}
                {[...Array(3)].map((_, j) => (
                  <motion.div
                    key={j}
                    className="absolute inset-0 border-2 border-white/30 rounded-full"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{
                      scale: [0.5, 1.5],
                      opacity: [0.5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: j * 0.6,
                    }}
                  />
                ))}
              </motion.button>

              {/* Glow effect */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${button.gradient} rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity -z-10`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

