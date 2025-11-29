import { useRef, useState, Suspense } from 'react'
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion'
import { Rocket, Sparkles, Zap, Stars, Globe, Code2, Palette, Layers, Box, Trophy, Target, ChevronRight, Play, Heart, Eye, TrendingUp } from 'lucide-react'
import { CustomCursor } from './components/CustomCursor'
import { MouseParallax } from './components/MouseParallax'
import { Scene3D } from './components/Scene3D'
import { ParallaxLayers } from './components/ParallaxLayers'
import { TypewriterSection } from './components/TypewriterSection'
import { FloatingCards } from './components/FloatingCards'
import { RippleEffect } from './components/RippleEffect'
import { TextReveal } from './components/TextReveal'
import { ParticlesSection } from './components/ParticlesSection'
import { InfiniteMarquee } from './components/InfiniteMarquee'
import { MagneticButtons } from './components/MagneticButtons'
import { DragDropSection } from './components/DragDropSection'
import { CardStack3D } from './components/CardStack3D'
import { ImageRevealScroll } from './components/ImageRevealScroll'
import { CircularText } from './components/CircularText'
import { LiquidButton } from './components/LiquidButton'
import { SpotlightCursor } from './components/SpotlightCursor'
import { BlobMorph } from './components/BlobMorph'
import { ScrollVelocity } from './components/ScrollVelocity'
import { SVGPathDraw } from './components/SVGPathDraw'
import { PhysicsSandbox } from './components/PhysicsSandbox'
import { GradientMesh } from './components/GradientMesh'

function App() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()
  
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <div ref={containerRef} className="bg-black text-white overflow-x-hidden cursor-none">
      <CustomCursor />
      
      {/* Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />
      
      {/* Floating Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full mix-blend-screen filter blur-3xl"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, ${
                ['rgba(168, 85, 247, 0.3)', 'rgba(59, 130, 246, 0.3)', 'rgba(236, 72, 153, 0.3)'][Math.floor(Math.random() * 3)]
              } 0%, transparent 70%)`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <HeroSection smoothProgress={smoothProgress} />
      
      {/* NUEVA: Sección 3D con Three.js */}
      <Scene3DSection />
      
      {/* NUEVA: Typewriter Effect */}
      <TypewriterSection />
      
      {/* 🆕 PARTICLES NETWORK INTERACTIVO */}
      <ParticlesSection />
      
      {/* MEJORADA: Parallax por Capas */}
      <ParallaxLayers />
      
      {/* Feature Cards Mejoradas */}
      <FeatureCardsEnhanced />
      
      {/* 🆕 INFINITE MARQUEE */}
      <InfiniteMarquee />
      
      {/* NUEVA: Floating Cards */}
      <FloatingCards />
      
      {/* 🆕 MAGNETIC BUTTONS */}
      <MagneticButtons />
      
      <InteractiveGallery />
      
      {/* 🆕 DRAG & DROP */}
      <DragDropSection />
      
      {/* NUEVA: Ripple Effect */}
      <RippleEffect />
      
      {/* 🆕 3D CARD STACK */}
      <CardStack3D />
      
      {/* NUEVA: Text Reveal */}
      <TextReveal />
      
      {/* 🆕 IMAGE REVEAL SCROLL */}
      <ImageRevealScroll />
      
      {/* 🆕 CIRCULAR TEXT */}
      <CircularText />
      
      <HorizontalScroll />
      
      {/* 🆕 LIQUID BUTTONS */}
      <LiquidButton />
      
      {/* 🆕 SPOTLIGHT CURSOR EFFECT */}
      <SpotlightCursor />
      
      {/* 🆕 BLOB MORPH INTERACTIVE */}
      <BlobMorph />
      
      <StatsSection />
      
      {/* 🆕 SCROLL VELOCITY */}
      <ScrollVelocity />
      
      <TimelineSection />
      
      {/* 🆕 SVG PATH DRAWING */}
      <SVGPathDraw />
      
      {/* 🆕 PHYSICS SANDBOX */}
      <PhysicsSandbox />
      
      {/* 🆕 GRADIENT MESH */}
      <GradientMesh />
      
      <FinalCTA />
    </div>
  )
}

function HeroSection({ smoothProgress }: { smoothProgress: any }) {
  const opacity = useTransform(smoothProgress, [0, 0.3], [1, 0])
  const scale = useTransform(smoothProgress, [0, 0.3], [1, 0.8])
  const y = useTransform(smoothProgress, [0, 0.3], [0, -100])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ opacity, scale, y }} className="relative z-10 text-center px-4 max-w-6xl">
        <MouseParallax strength={30}>
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1.5, type: "spring", bounce: 0.4 }}
            className="mb-8 inline-block"
          >
            <div className="relative">
              <motion.div
                animate={{ 
                  boxShadow: [
                    "0 0 40px rgba(168, 85, 247, 0.8)",
                    "0 0 80px rgba(59, 130, 246, 0.8)",
                    "0 0 40px rgba(168, 85, 247, 0.8)",
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="relative bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 p-8 rounded-3xl"
              >
                <Rocket className="w-32 h-32" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-4 border-purple-500/30 rounded-3xl"
                  style={{ borderRadius: '30%' }}
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-4 border-blue-500/30 rounded-3xl scale-110"
                  style={{ borderRadius: '40%' }}
                />
              </motion.div>
            </div>
          </motion.div>
        </MouseParallax>

        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <h1 className="text-8xl md:text-[12rem] font-black mb-6 leading-none">
            <motion.span
              className="inline-block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ backgroundSize: '200% 200%' }}
            >
              PARALLAX
            </motion.span>
          </h1>
          
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-3xl md:text-4xl text-gray-300 mb-12 font-light"
          >
            La experiencia web más{' '}
            <span className="font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              avanzada
            </span>
            {' '}del mundo
          </motion.p>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="flex gap-6 justify-center flex-wrap"
          >
            <motion.button
              whileHover={{ scale: 1.1, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-10 py-5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-bold text-xl overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explorar Magia <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-white/5 backdrop-blur-xl rounded-full font-bold text-xl border-2 border-white/20 flex items-center gap-2"
            >
              <Play className="w-6 h-6" /> Ver Demo
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="text-white/70 text-sm flex flex-col items-center gap-3">
          <span className="font-semibold">Descubre la magia</span>
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 16, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-3 bg-white/70 rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function Scene3DSection() {
  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          3D Interactivo
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl text-center text-gray-400 mb-12"
        >
          Arrastra para rotar • WebGL + Three.js
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-[600px] rounded-3xl overflow-hidden border border-white/10 bg-black/50 backdrop-blur-xl"
        >
          <Suspense fallback={
            <div className="h-full flex items-center justify-center">
              <div className="text-2xl text-gray-400">Cargando 3D...</div>
            </div>
          }>
            <Scene3D />
          </Suspense>
        </motion.div>
      </div>
    </section>
  )
}

function FeatureCardsEnhanced() {
  const features = [
    { icon: Code2, title: "Código Limpio", desc: "Arquitectura moderna y escalable", gradient: "from-purple-500 to-pink-500" },
    { icon: Palette, title: "Diseño Único", desc: "Interfaces que inspiran", gradient: "from-pink-500 to-red-500" },
    { icon: Zap, title: "Ultra Rápido", desc: "Optimizado hasta el último pixel", gradient: "from-yellow-500 to-orange-500" },
    { icon: Layers, title: "Componentes", desc: "Reutilizables y modulares", gradient: "from-green-500 to-emerald-500" },
    { icon: Box, title: "3D Ready", desc: "Profundidad y perspectiva", gradient: "from-blue-500 to-cyan-500" },
    { icon: Globe, title: "Global", desc: "Alcance internacional", gradient: "from-indigo-500 to-purple-500" },
  ]

  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <section ref={ref} className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          style={{ y, opacity }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
            Características Épicas
          </h2>
          <p className="text-2xl text-gray-400">Con parallax real en cada capa</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <FeatureCardParallax key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureCardParallax({ feature, index }: { feature: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [50 * (index % 2 === 0 ? 1 : -1), -50 * (index % 2 === 0 ? 1 : -1)])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    setRotateY((x - centerX) / 10)
    setRotateX((centerY - y) / 10)
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative"
    >
      <motion.div
        style={{
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: 'transform 0.1s ease-out',
        }}
        className="relative h-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 overflow-hidden"
      >
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
        />
        
        <motion.div
          whileHover={{ scale: 1.1, rotate: 360 }}
          transition={{ duration: 0.6 }}
          className={`inline-flex p-4 bg-gradient-to-br ${feature.gradient} rounded-2xl mb-6`}
        >
          <feature.icon className="w-12 h-12" />
        </motion.div>

        <h3 className="text-3xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
          {feature.title}
        </h3>
        <p className="text-lg text-gray-400 group-hover:text-gray-300 transition-colors">
          {feature.desc}
        </p>

        <motion.div
          className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${feature.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
        />
      </motion.div>
    </motion.div>
  )
}

function InteractiveGallery() {
  const items = [
    { icon: Sparkles, color: 'from-purple-500 to-pink-500', label: 'Innovación' },
    { icon: Trophy, color: 'from-yellow-500 to-orange-500', label: 'Excelencia' },
    { icon: Target, color: 'from-green-500 to-emerald-500', label: 'Precisión' },
    { icon: Stars, color: 'from-blue-500 to-cyan-500', label: 'Calidad' },
  ]

  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-8xl font-black mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Interacción Total
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", bounce: 0.5 }}
              whileHover={{ scale: 1.1, rotate: 5, zIndex: 10 }}
              className="relative aspect-square"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-3xl p-8 flex flex-col items-center justify-center gap-4 cursor-pointer`}>
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                >
                  <item.icon className="w-20 h-20" />
                </motion.div>
                <span className="text-2xl font-bold">{item.label}</span>
              </div>
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-3xl blur-2xl opacity-0 hover:opacity-50 transition-opacity`}
                style={{ zIndex: -1 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HorizontalScroll() {
  const targetRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  })

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"])

  const items = [
    { title: "Diseño", desc: "Interfaces modernas", icon: Palette },
    { title: "Desarrollo", desc: "Código impecable", icon: Code2 },
    { title: "Performance", desc: "Velocidad máxima", icon: Zap },
    { title: "Experiencia", desc: "UX excepcional", icon: Sparkles },
    { title: "Innovación", desc: "Siempre adelante", icon: Rocket },
    { title: "Calidad", desc: "Sin compromisos", icon: Trophy },
  ]

  return (
    <section ref={targetRef} className="relative h-[150vh]">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-8 px-8">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex-shrink-0 w-[400px] h-[500px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 flex flex-col justify-between"
            >
              <div>
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mb-8">
                  <item.icon className="w-10 h-10" />
                </div>
                <h3 className="text-5xl font-black mb-4">{item.title}</h3>
                <p className="text-2xl text-gray-400">{item.desc}</p>
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-purple-400 font-bold text-xl flex items-center gap-2 cursor-pointer"
              >
                Explorar <ChevronRight />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function StatsSection() {
  const stats = [
    { icon: Eye, value: "500K+", label: "Visualizaciones" },
    { icon: Heart, value: "50K+", label: "Me Gusta" },
    { icon: TrendingUp, value: "99%", label: "Satisfacción" },
    { icon: Trophy, value: "100+", label: "Premios" },
  ]

  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <CountUpStat key={i} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CountUpStat({ stat, index }: { stat: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.3, type: "spring", bounce: 0.5 }}
        className="inline-flex p-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-3xl mb-6"
      >
        <stat.icon className="w-12 h-12" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.5 }}
        className="text-6xl font-black mb-2 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
      >
        {stat.value}
      </motion.div>
      <div className="text-xl text-gray-400">{stat.label}</div>
    </motion.div>
  )
}

function TimelineSection() {
  const events = [
    { year: "2024", title: "Lanzamiento", desc: "El comienzo de algo grande" },
    { year: "2025", title: "Expansión", desc: "Crecimiento exponencial" },
    { year: "2026", title: "Innovación", desc: "Tecnología del futuro" },
    { year: "2027", title: "Dominio", desc: "Líderes del mercado" },
  ]

  return (
    <section className="relative py-32 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-8xl font-black mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Nuestra Historia
            </span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-pink-500 to-blue-500" />
          
          {events.map((event, i) => (
            <TimelineEvent key={i} event={event} index={i} isLeft={i % 2 === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineEvent({ event, index, isLeft }: { event: any; index: number; isLeft: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className={`relative flex items-center mb-20 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
    >
      <div className={`w-5/12 ${isLeft ? 'text-right pr-12' : 'text-left pl-12'}`}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8"
        >
          <div className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            {event.year}
          </div>
          <h3 className="text-3xl font-bold mb-3">{event.title}</h3>
          <p className="text-xl text-gray-400">{event.desc}</p>
        </motion.div>
      </div>
      
      <motion.div
        whileHover={{ scale: 1.2, rotate: 180 }}
        className="absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-4 border-black"
      />
      
      <div className="w-5/12" />
    </motion.div>
  )
}

function FinalCTA() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 blur-3xl"
      />

      <div className="relative z-10 text-center max-w-5xl">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.5, duration: 1 }}
        >
          <motion.h2
            className="text-7xl md:text-[10rem] font-black mb-8 leading-none"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <span 
              className="bg-gradient-to-r from-purple-400 via-pink-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
              style={{ backgroundSize: '200% 200%' }}
            >
              ¿LISTO?
            </span>
          </motion.h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl text-gray-300 mb-12"
        >
          Vamos a crear algo extraordinario juntos
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.1, rotate: 3 }}
          whileTap={{ scale: 0.95 }}
          className="px-16 py-8 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-full font-black text-3xl shadow-2xl relative group overflow-hidden"
        >
          <span className="relative z-10">¡EMPEZAR AHORA! 🚀</span>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-gray-500 text-xl"
        >
          ⭐ ¿Impresionado? ¡Aún hay más! ⭐
        </motion.p>
      </div>
    </section>
  )
}

export default App
