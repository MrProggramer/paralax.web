import Marquee from "react-fast-marquee"
import { motion } from "framer-motion"
import { Star, Zap, Heart, Sparkles, Trophy, Target, Rocket, Globe } from "lucide-react"

const items = [
  { icon: Star, text: "INNOVACIÓN", color: "from-purple-500 to-pink-500" },
  { icon: Zap, text: "VELOCIDAD", color: "from-yellow-500 to-orange-500" },
  { icon: Heart, text: "PASIÓN", color: "from-pink-500 to-red-500" },
  { icon: Sparkles, text: "CREATIVIDAD", color: "from-blue-500 to-cyan-500" },
  { icon: Trophy, text: "EXCELENCIA", color: "from-yellow-500 to-red-500" },
  { icon: Target, text: "PRECISIÓN", color: "from-green-500 to-emerald-500" },
  { icon: Rocket, text: "PERFORMANCE", color: "from-purple-500 to-blue-500" },
  { icon: Globe, text: "GLOBAL", color: "from-indigo-500 to-purple-500" },
]

export function InfiniteMarquee() {
  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-6xl md:text-8xl font-black text-center mb-20 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
      >
        Infinite Scroll
      </motion.h2>

      <div className="space-y-8">
        <Marquee gradient={false} speed={50} className="py-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="mx-6"
            >
              <div className={`bg-gradient-to-r ${item.color} rounded-3xl px-12 py-8 flex items-center gap-4 shadow-2xl`}>
                <item.icon className="w-12 h-12 text-white" />
                <span className="text-3xl font-black text-white whitespace-nowrap">
                  {item.text}
                </span>
              </div>
            </motion.div>
          ))}
        </Marquee>

        <Marquee gradient={false} speed={50} direction="right" className="py-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="mx-6"
            >
              <div className={`bg-gradient-to-r ${item.color} rounded-3xl px-12 py-8 flex items-center gap-4 shadow-2xl border-4 border-white/20`}>
                <span className="text-3xl font-black text-white whitespace-nowrap">
                  {item.text}
                </span>
                <item.icon className="w-12 h-12 text-white" />
              </div>
            </motion.div>
          ))}
        </Marquee>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-2xl text-center text-gray-400 mt-12"
      >
        Hover sobre cualquier elemento • Scroll infinito bidireccional
      </motion.p>
    </section>
  )
}

