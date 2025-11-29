import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function CircularText() {
  const text = "PARALLAX • INNOVATION • CREATIVITY • DESIGN • "
  const chars = text.split("")

  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <div className="relative w-[500px] h-[500px]">
          {/* Rotating text */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0"
          >
            {chars.map((char, i) => (
              <span
                key={i}
                className="absolute left-1/2 text-2xl font-bold text-purple-400"
                style={{
                  height: "250px",
                  transform: `rotate(${(360 / chars.length) * i}deg)`,
                  transformOrigin: "0 250px",
                }}
              >
                {char}
              </span>
            ))}
          </motion.div>

          {/* Center content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 180 }}
              transition={{ duration: 0.6 }}
              className="w-64 h-64 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-full flex items-center justify-center shadow-2xl cursor-pointer"
            >
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-32 h-32 text-white" />
              </motion.div>
            </motion.div>
          </div>

          {/* Orbiting particles */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0"
            >
              <div
                className="absolute w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
                style={{
                  left: "50%",
                  top: "0%",
                  transform: "translateX(-50%)",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-2xl text-center text-gray-400 mt-12"
      >
        Texto circular rotando infinitamente • 8 partículas en órbita
      </motion.p>
    </section>
  )
}

