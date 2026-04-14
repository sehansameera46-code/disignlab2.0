'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleMouseDown = () => setIsDragging(true)
  const handleMouseUp = () => setIsDragging(false)
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX)
  }
  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX)
  }

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false)
    window.addEventListener('mouseup', handleGlobalMouseUp)
    window.addEventListener('touchend', handleGlobalMouseUp)
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp)
      window.removeEventListener('touchend', handleGlobalMouseUp)
    }
  }, [])

  return (
    <section id="showcase" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-tag">Transformations</span>
          <h2 className="font-syne text-4xl sm:text-5xl font-extrabold mt-4 mb-4">Before & After</h2>
          <p className="text-muted max-w-lg mx-auto">
            Drag the slider to see the transformation power of our editing and retouching.
          </p>
        </motion.div>

        {/* Before/After Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          ref={containerRef}
          className="relative aspect-video rounded-2xl overflow-hidden border border-white/[0.08] cursor-ew-resize select-none"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseUp}
          onTouchMove={handleTouchMove}
        >
          {/* Before Panel */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d0d] via-[#1a1a2e] to-[#0a0a0a] flex items-center justify-center">
            <div className="text-center opacity-20">
              <div className="text-6xl mb-4">📷</div>
              <div className="font-syne text-2xl font-bold">BEFORE</div>
            </div>
          </div>

          {/* After Panel (Clipped) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo via-cyan to-purple-600 flex items-center justify-center w-full">
              <div className="text-center opacity-80">
                <div className="text-6xl mb-4">🎨</div>
                <div className="font-syne text-2xl font-bold">AFTER</div>
              </div>
            </div>
          </div>

          {/* Labels */}
          <span className="absolute bottom-4 left-4 px-4 py-1.5 rounded-full bg-black/50 text-white/80 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
            Original
          </span>
          <span className="absolute bottom-4 right-4 px-4 py-1.5 rounded-full bg-indigo/50 text-white text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
            Enhanced
          </span>

          {/* Slider Handle */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-white cursor-ew-resize"
            style={{ left: `${sliderPosition}%` }}
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
              <MoveHorizontal className="w-5 h-5 text-black" />
            </div>
          </div>
        </motion.div>

        <p className="text-center text-muted text-sm mt-6">← Drag to compare →</p>
      </div>
    </section>
  )
}
