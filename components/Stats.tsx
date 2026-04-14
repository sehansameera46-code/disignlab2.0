'use client'

import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { useEffect, useState, useRef } from 'react'

const stats = [
  { target: 200, suffix: '+', label: 'Projects Done' },
  { target: 50, suffix: '+', label: 'Happy Clients' },
  { target: 5, suffix: '★', label: 'Star Rating' },
  { target: 3, suffix: ' Yrs', label: 'Experience' },
]

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)
            const duration = 1800
            const steps = 60
            const increment = target / steps
            let current = 0
            const timer = setInterval(() => {
              current += increment
              if (current >= target) {
                setCount(target)
                clearInterval(timer)
              } else {
                setCount(Math.floor(current))
              }
            }, duration / steps)
          }
        })
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [target, hasAnimated])

  return (
    <div ref={ref} className="font-syne text-4xl sm:text-5xl font-extrabold bg-gradient-to-br from-white to-cyan bg-clip-text text-transparent">
      {count}{suffix}
    </div>
  )
}

export default function Stats() {
  return (
    <section id="stats" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass p-8 text-center group hover:border-indigo/30 transition-all duration-300"
            >
              <AnimatedNumber target={stat.target} suffix={stat.suffix} />
              <div className="mt-2 text-sm text-muted uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
