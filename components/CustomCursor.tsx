'use client'

import { useEffect, useState } from 'react'
import { Rocket } from 'lucide-react'

export default function CustomCursor() {
  const [isScrolling, setIsScrolling] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout

    const handleScroll = () => {
      setIsScrolling(true)
      document.body.classList.add('scrolling')
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false)
        document.body.classList.remove('scrolling')
      }, 200)
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(scrollTimeout)
      document.body.classList.remove('scrolling')
    }
  }, [])

  return (
    <div
      className={`fixed pointer-events-none z-[9999] transition-opacity duration-300 ${
        isScrolling ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        left: `${mousePosition.x}px`,
        top: `${mousePosition.y}px`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div className="animate-float">
        <Rocket 
          size={28} 
          className="text-ai-cyan"
          style={{
            filter: 'drop-shadow(0 0 10px rgba(34, 211, 238, 0.9)) drop-shadow(0 0 20px rgba(34, 211, 238, 0.5))',
          }}
        />
      </div>
    </div>
  )
}

