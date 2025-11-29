import { TypeAnimation } from 'react-type-animation'
import { motion } from 'framer-motion'

export function TypewriterSection() {
  return (
    <section className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-black mb-12 text-white">
            Somos Expertos En
          </h2>
          
          <div className="text-6xl md:text-9xl font-black min-h-[200px] flex items-center justify-center">
            <TypeAnimation
              sequence={[
                'DISEÑO',
                2000,
                'DESARROLLO',
                2000,
                'INNOVACIÓN',
                2000,
                'CREATIVIDAD',
                2000,
                'PERFORMANCE',
                2000,
                'EXPERIENCIA',
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
              repeat={Infinity}
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-2xl md:text-3xl text-gray-400 mt-12"
          >
            Y lo hacemos con pasión y excelencia
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

