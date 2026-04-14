'use client'

import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Film, Palette, Image } from 'lucide-react'

const icons = {
  videoEditing: Film,
  graphicDesign: Palette,
  photoRetouching: Image,
}

export default function Services() {
  const { content } = useStore()
  const { services } = content

  const serviceKeys = Object.keys(services) as Array<keyof typeof services>

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-tag">What We Do</span>
          <h2 className="font-syne text-4xl sm:text-5xl font-extrabold mt-4 mb-4">Premium Services</h2>
          <p className="text-muted max-w-lg mx-auto">
            World-class creative output powered by industry expertise and cutting-edge tools.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {serviceKeys.map((key, i) => {
            const service = services[key]
            const Icon = icons[key]
            
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="glass p-8 relative overflow-hidden group cursor-pointer"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-radial from-indigo/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo/30 to-cyan/20 border border-indigo/30 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-cyan" />
                  </div>
                  
                  <h3 className="font-syne text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted text-sm mb-6 leading-relaxed">{service.description}</p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-3 text-sm text-white/70">
                        <span className="text-cyan">→</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Animated Border */}
                <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 rounded-[20px] bg-gradient-to-r from-indigo via-cyan to-indigo animate-spin-slow" style={{ padding: '1px', WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }} />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
