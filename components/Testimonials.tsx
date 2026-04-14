'use client'

import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const { testimonials } = useStore()

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-tag">Client Love</span>
          <h2 className="font-syne text-4xl sm:text-5xl font-extrabold mt-4 mb-4">What They Say</h2>
        </motion.div>

        {/* Testimonials Track */}
        <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass p-8 min-w-[340px] max-w-[340px] snap-start flex-shrink-0"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className={`w-5 h-5 ${
                      j < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'
                    }`}
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-white/70 italic mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo to-cyan flex items-center justify-center font-syne font-bold text-lg">
                  {testimonial.initial}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
