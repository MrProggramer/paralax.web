import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function ImageRevealScroll() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const clipPath1 = useTransform(
    scrollYProgress,
    [0, 0.5],
    ["inset(50% 50% 50% 50%)", "inset(0% 0% 0% 0%)"]
  )
  const clipPath2 = useTransform(
    scrollYProgress,
    [0.3, 0.8],
    ["inset(50% 50% 50% 50%)", "inset(0% 0% 0% 0%)"]
  )

  return (
    <section ref={containerRef} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ scale, opacity }} className="relative w-full max-w-7xl px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-black text-center mb-12 relative z-10"
          >
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Scroll para Revelar
            </span>
          </motion.h2>

          <div className="grid grid-cols-2 gap-8">
            <motion.div
              style={{ clipPath: clipPath1 }}
              className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-purple-500 to-pink-500"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-black text-white">01</span>
              </div>
            </motion.div>

            <motion.div
              style={{ clipPath: clipPath2 }}
              className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-blue-500 to-cyan-500"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-black text-white">02</span>
              </div>
            </motion.div>

            <motion.div
              style={{ clipPath: clipPath2 }}
              className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-yellow-500 to-orange-500"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-black text-white">03</span>
              </div>
            </motion.div>

            <motion.div
              style={{ clipPath: clipPath1 }}
              className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-green-500 to-emerald-500"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-black text-white">04</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

