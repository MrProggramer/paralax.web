import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, useVelocity } from 'framer-motion'

export function ScrollVelocity() {
  const targetRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  })

  const scrollVelocity = useVelocity(scrollYProgress)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  })

  const scale = useTransform(smoothVelocity, [-0.5, 0, 0.5], [0.8, 1, 1.2])
  const rotate = useTransform(smoothVelocity, [-0.5, 0, 0.5], [-45, 0, 45])
  const skewX = useTransform(smoothVelocity, [-0.5, 0, 0.5], [-10, 0, 10])

  const words = ["SCROLL", "FASTER", "VELOCITY", "SPEED"]

  return (
    <section ref={targetRef} className="relative h-[150vh] flex items-center justify-center">
      <div className="sticky top-0 h-screen flex items-center justify-center">
        <div className="text-center">
          {words.map((word, i) => (
            <motion.div
              key={i}
              style={{ 
                scale,
                rotate: i % 2 === 0 ? rotate : useTransform(rotate, (v) => -v),
                skewX: i % 2 === 0 ? skewX : useTransform(skewX, (v) => -v),
              }}
              className="text-8xl md:text-[12rem] font-black leading-none mb-4"
            >
              <span 
                className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
                style={{
                  display: 'inline-block',
                }}
              >
                {word}
              </span>
            </motion.div>
          ))}

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-2xl text-gray-400 mt-8"
          >
            La velocidad del scroll afecta la escala y rotación
          </motion.p>
        </div>
      </div>
    </section>
  )
}

