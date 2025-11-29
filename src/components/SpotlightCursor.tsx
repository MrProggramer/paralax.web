import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Eye } from 'lucide-react'

export function SpotlightCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePosition({ 
          x: e.clientX - rect.left, 
          y: e.clientY - rect.top 
        })
      }
    }
    
    window.addEventListener('mousemove', updateMousePosition)
    return () => window.removeEventListener('mousemove', updateMousePosition)
  }, [])

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center mb-20 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          Spotlight Effect
        </motion.h2>

        <div 
          ref={containerRef}
          className="relative h-[600px] bg-black rounded-3xl overflow-hidden"
        >
          {/* Content beneath spotlight */}
          <div className="absolute inset-0 p-12">
            <div className="grid grid-cols-3 gap-8 h-full">
              {[...Array(9)].map((_, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 flex items-center justify-center cursor-pointer transition-all duration-300"
                >
                  <Eye className="w-16 h-16 text-white" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Dark overlay with spotlight */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle 250px at ${mousePosition.x}px ${mousePosition.y}px, transparent 0%, rgba(0,0,0,0.92) 100%)`,
            }}
          />

          {/* Center text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-2xl text-white/80 font-semibold"
              >
                Mueve el mouse para revelar • Hover para interactuar
              </motion.p>
            </div>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xl text-center text-gray-400 mt-8"
        >
          Ilumina con tu cursor • 9 elementos ocultos • Click para interactuar
        </motion.p>
      </div>
    </section>
  )
}
