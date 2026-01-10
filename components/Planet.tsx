'use client'

import { motion } from 'framer-motion'

interface PlanetProps {
  size?: number
  color: string
  position: { top?: string; bottom?: string; left?: string; right?: string }
  delay?: number
  rings?: boolean
  glow?: boolean
}

export default function Planet({ 
  size = 150, 
  color, 
  position, 
  delay = 0,
  rings = false,
  glow = true
}: PlanetProps) {
  return (
    <motion.div
      className="absolute pointer-events-none z-0"
      style={{
        ...position,
        width: `${size}px`,
        height: `${size}px`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        rotate: 360,
      }}
      transition={{
        opacity: { duration: 1, delay },
        scale: { duration: 1, delay },
        rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
      }}
    >
      {glow && (
        <div
          className="absolute inset-0 rounded-full blur-2xl opacity-50"
          style={{ backgroundColor: color }}
        />
      )}
      <div
        className="relative w-full h-full rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${color}88, ${color}44, ${color}22)`,
          boxShadow: `inset -20px -20px 40px ${color}66, 0 0 60px ${color}44`,
        }}
      >
        {rings && (
          <div
            className="absolute inset-0 rounded-full border-2 opacity-30"
            style={{
              borderColor: color,
              transform: 'rotate(45deg)',
              width: '120%',
              height: '120%',
              top: '-10%',
              left: '-10%',
            }}
          />
        )}
        {/* Planet surface details */}
        <div
          className="absolute inset-0 rounded-full opacity-20"
          style={{
            background: `radial-gradient(circle at 20% 30%, transparent 30%, ${color}88 30%)`,
          }}
        />
      </div>
    </motion.div>
  )
}


