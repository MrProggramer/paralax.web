import { motion } from 'framer-motion'
import { Code, Palette, Rocket, Zap, Heart, Star, Trophy, Globe } from 'lucide-react'

const cards = [
  { icon: Code, title: "Development", desc: "Clean & Modern Code", color: "from-purple-500 to-pink-500" },
  { icon: Palette, title: "Design", desc: "Beautiful Interfaces", color: "from-blue-500 to-cyan-500" },
  { icon: Rocket, title: "Performance", desc: "Lightning Fast", color: "from-yellow-500 to-orange-500" },
  { icon: Zap, title: "Power", desc: "Unlimited Potential", color: "from-green-500 to-emerald-500" },
  { icon: Heart, title: "Passion", desc: "Made with Love", color: "from-pink-500 to-red-500" },
  { icon: Star, title: "Quality", desc: "Premium Standards", color: "from-indigo-500 to-purple-500" },
  { icon: Trophy, title: "Excellence", desc: "Award Winning", color: "from-yellow-500 to-red-500" },
  { icon: Globe, title: "Global", desc: "Worldwide Reach", color: "from-blue-500 to-purple-500" },
]

export function CardStack3D() {
  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center mb-20 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
        >
          Stack 3D
        </motion.h2>

        <div className="relative h-[700px] flex items-center justify-center perspective-1000">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ 
                opacity: 0,
                y: i * 40,
                rotateX: i * 5,
                scale: 1 - i * 0.05,
                zIndex: cards.length - i
              }}
              whileInView={{ 
                opacity: 1,
                y: i * 40,
                rotateX: i * 5,
                scale: 1 - i * 0.05
              }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{
                y: i * 40 - 20,
                scale: 1 - i * 0.05 + 0.05,
                zIndex: 999,
                transition: { duration: 0.2 }
              }}
              className="absolute"
              style={{ 
                transformStyle: 'preserve-3d',
              }}
            >
              <div className={`w-[600px] h-[300px] bg-gradient-to-br ${card.color} rounded-3xl p-10 shadow-2xl cursor-pointer`}>
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                    <card.icon className="w-16 h-16 text-white" />
                  </div>
                  <div>
                    <h3 className="text-5xl font-black text-white mb-3">
                      {card.title}
                    </h3>
                    <p className="text-2xl text-white/90">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl text-center text-gray-400 mt-12"
        >
          8 cards apiladas con perspectiva 3D • Hover para elevar
        </motion.p>
      </div>
    </section>
  )
}

