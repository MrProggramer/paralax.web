import { useRef, type ReactNode } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'
import { useMousePosition } from '../hooks/useMousePosition'

interface MouseParallaxProps {
  children: ReactNode
  strength?: number
  className?: string
}

export function MouseParallax({ children, strength = 20, className = '' }: MouseParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const mousePosition = useMousePosition()
  
  const centerX = typeof window !== 'undefined' ? window.innerWidth / 2 : 0
  const centerY = typeof window !== 'undefined' ? window.innerHeight / 2 : 0
  
  const x = useSpring(
    useTransform(() => (mousePosition.x - centerX) / centerX * strength),
    { stiffness: 100, damping: 30 }
  )
  
  const y = useSpring(
    useTransform(() => (mousePosition.y - centerY) / centerY * strength),
    { stiffness: 100, damping: 30 }
  )

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

