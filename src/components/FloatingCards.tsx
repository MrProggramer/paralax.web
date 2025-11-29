import { motion } from 'framer-motion'
import { Code, Palette, Rocket, Zap, Heart, Star } from 'lucide-react'

const cards = [
  { icon: Code, title: 'Clean Code', color: 'from-blue-500 to-cyan-500', delay: 0 },
  { icon: Palette, title: 'Design', color: 'from-purple-500 to-pink-500', delay: 0.2 },
  { icon: Rocket, title: 'Fast', color: 'from-orange-500 to-red-500', delay: 0.4 },
  { icon: Zap, title: 'Power', color: 'from-yellow-500 to-orange-500', delay: 0.6 },
  { icon: Heart, title: 'Passion', color: 'from-pink-500 to-red-500', delay: 0.8 },
  { icon: Star, title: 'Quality', color: 'from-indigo-500 to-purple-500', delay: 1 },
]

export function FloatingCards() {
  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center mb-20 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
        >
          Elementos Flotantes
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 100, rotate: -10 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                delay: card.delay, 
                type: "spring", 
                stiffness: 100,
                damping: 15
              }}
              whileHover={{ 
                y: -20, 
                rotate: Math.random() * 10 - 5,
                scale: 1.1,
                zIndex: 10
              }}
              className="relative group cursor-pointer"
            >
              <div className={`bg-gradient-to-br ${card.color} rounded-3xl p-8 aspect-square flex flex-col items-center justify-center gap-4 shadow-2xl`}>
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                >
                  <card.icon className="w-20 h-20 text-white" />
                </motion.div>
                <h3 className="text-3xl font-bold text-white">{card.title}</h3>
              </div>

              {/* Glow effect */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${card.color} rounded-3xl blur-2xl opacity-0 group-hover:opacity-60 transition-opacity -z-10`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

