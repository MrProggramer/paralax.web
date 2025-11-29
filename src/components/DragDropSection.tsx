import { motion } from 'framer-motion'
import { Code, Palette, Rocket, Zap } from 'lucide-react'

const items = [
  { id: 1, icon: Code, text: "Drag Me", color: "from-purple-500 to-pink-500" },
  { id: 2, icon: Palette, text: "Move Me", color: "from-blue-500 to-cyan-500" },
  { id: 3, icon: Rocket, text: "Throw Me", color: "from-yellow-500 to-orange-500" },
  { id: 4, icon: Zap, text: "Grab Me", color: "from-green-500 to-emerald-500" },
]

export function DragDropSection() {
  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          Drag & Drop
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl text-center text-gray-400 mb-20"
        >
          Arrastra los elementos libremente • Física realista
        </motion.p>

        <div className="relative h-[600px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-gray-500 text-xl">Zona de Arrastre</p>
          </div>

          {items.map((item, i) => (
            <motion.div
              key={item.id}
              drag
              dragConstraints={{ left: -300, right: 300, top: -200, bottom: 200 }}
              dragElastic={0.1}
              dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
              initial={{ 
                x: (i % 2 === 0 ? -150 : 150) + (Math.random() * 100 - 50),
                y: (i < 2 ? -100 : 100) + (Math.random() * 100 - 50)
              }}
              whileHover={{ scale: 1.1 }}
              whileDrag={{ scale: 1.2, rotate: 5 }}
              className="absolute top-1/2 left-1/2 cursor-grab active:cursor-grabbing"
            >
              <div className={`bg-gradient-to-r ${item.color} rounded-3xl px-10 py-6 flex items-center gap-4 shadow-2xl`}>
                <item.icon className="w-10 h-10 text-white" />
                <span className="text-2xl font-black text-white whitespace-nowrap">
                  {item.text}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

