import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function TextReveal() {
  const targetRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100])

  const words = "Creamos experiencias digitales que inspiran".split(" ")

  return (
    <section ref={targetRef} className="relative h-[150vh] flex items-center justify-center">
      <motion.div 
        style={{ opacity, scale, y }}
        className="max-w-6xl px-4 text-center"
      >
        <div className="text-5xl md:text-8xl font-black leading-tight">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                delay: i * 0.1,
                duration: 0.8,
                type: "spring"
              }}
              className="inline-block mr-4 mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent hover:scale-110 transition-transform cursor-pointer"
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: words.length * 0.1 + 0.3 }}
          className="mt-12"
        >
          <p className="text-2xl md:text-3xl text-gray-400">
            Cada palabra cobra vida con scroll
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

