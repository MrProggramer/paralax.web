import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Layers, Zap, Sparkles, Star } from 'lucide-react'

export function ParallaxLayers() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Different parallax speeds for each layer
  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [200, -200])
  const y3 = useTransform(scrollYProgress, [0, 1], [300, -300])
  const y4 = useTransform(scrollYProgress, [0, 1], [400, -400])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])

  return (
    <section ref={containerRef} className="relative h-[150vh] flex items-center justify-center overflow-hidden">
      {/* Background layer - slowest */}
      <motion.div 
        style={{ y: y1, opacity }} 
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl" />
      </motion.div>

      {/* Layer 2 */}
      <motion.div 
        style={{ y: y2, opacity }} 
        className="absolute inset-0"
      >
        <motion.div 
          className="absolute top-20 left-20"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Layers className="w-32 h-32 text-purple-400/30" />
        </motion.div>
        <motion.div 
          className="absolute bottom-20 right-20"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <Star className="w-40 h-40 text-blue-400/30" />
        </motion.div>
      </motion.div>

      {/* Layer 3 */}
      <motion.div 
        style={{ y: y3, opacity }} 
        className="absolute inset-0"
      >
        <motion.div 
          className="absolute top-1/3 right-1/4"
          animate={{ 
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <Zap className="w-24 h-24 text-yellow-400/50" />
        </motion.div>
        <motion.div 
          className="absolute bottom-1/3 left-1/4"
          animate={{ 
            y: [0, 30, 0],
            rotate: [0, -10, 10, 0]
          }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <Sparkles className="w-28 h-28 text-pink-400/50" />
        </motion.div>
      </motion.div>

      {/* Main content - fastest layer */}
      <motion.div 
        style={{ y: y4, scale, opacity }} 
        className="relative z-10 text-center px-4 max-w-4xl"
      >
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-12 shadow-2xl">
          <h2 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Profundidad Real
          </h2>
          <p className="text-2xl md:text-3xl text-gray-300 mb-8">
            4 capas independientes moviéndose a diferentes velocidades
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <div className="px-6 py-3 bg-purple-500/20 rounded-full border border-purple-500/50">
              Capa 1: +100px
            </div>
            <div className="px-6 py-3 bg-pink-500/20 rounded-full border border-pink-500/50">
              Capa 2: +200px
            </div>
            <div className="px-6 py-3 bg-blue-500/20 rounded-full border border-blue-500/50">
              Capa 3: +300px
            </div>
            <div className="px-6 py-3 bg-cyan-500/20 rounded-full border border-cyan-500/50">
              Capa 4: +400px
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

