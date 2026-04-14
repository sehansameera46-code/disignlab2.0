'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Mail, Phone, Clock, ArrowLeftRight, ArrowUpDown } from 'lucide-react'

export default function Contact() {
  const { content, addContact } = useStore()
  const { contact, flipCard } = content
  const [cardFlipped, setCardFlipped] = useState(false)
  const [animating, setAnimating] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const triggerFlip = (axis: 'h' | 'v') => {
    if (animating) return
    setAnimating(true)
    setCardFlipped(!cardFlipped)
    setTimeout(() => setAnimating(false), 1200)
  }

  const handleFlipClick = () => {
    if (animating) return
    setCardFlipped(!cardFlipped)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addContact({
      name: formData.name,
      email: formData.email,
      service: formData.service,
      message: formData.message,
    })
    setSubmitted(true)
    setFormData({ name: '', email: '', service: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-tag">Let&apos;s Talk</span>
          <h2 className="font-syne text-4xl sm:text-5xl font-extrabold mt-4 mb-4">Start Your Project</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-syne text-2xl font-bold mb-4">
              Ready to create something extraordinary?
            </h3>
            <p className="text-muted mb-8 leading-relaxed">
              Tell us about your project and let&apos;s build something amazing together. We typically respond within 2 hours.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo/30 to-cyan/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider">Email</div>
                  <div className="text-white">{contact.email}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo/30 to-cyan/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider">WhatsApp</div>
                  <div className="text-white">{contact.whatsapp}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo/30 to-cyan/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider">Response Time</div>
                  <div className="text-white">{contact.responseTime}</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3D Flip Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <div className="flip-card-container w-full max-w-md">
              <div
                className="flip-card relative w-full h-[400px] cursor-pointer"
                style={{ transform: cardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                onClick={handleFlipClick}
              >
                {/* Front */}
                <div className="flip-card-front absolute inset-0 glass overflow-hidden">
                  <img
                    src={flipCard.frontImage}
                    alt={flipCard.frontTitle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h4 className="font-syne text-xl font-bold mb-2 bg-gradient-to-r from-white to-cyan bg-clip-text text-transparent">
                      {flipCard.frontTitle}
                    </h4>
                    <p className="text-sm text-white/70">{flipCard.frontDescription}</p>
                  </div>
                </div>

                {/* Back */}
                <div className="flip-card-back absolute inset-0 glass overflow-hidden">
                  <img
                    src={flipCard.backImage}
                    alt={flipCard.backTitle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h4 className="font-syne text-xl font-bold mb-2 bg-gradient-to-r from-white to-cyan bg-clip-text text-transparent">
                      {flipCard.backTitle}
                    </h4>
                    <p className="text-sm text-white/70">{flipCard.backDescription}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Flip Controls */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => triggerFlip('h')}
                className="px-4 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm font-medium hover:bg-indigo/20 hover:border-cyan/50 transition-all flex items-center gap-2"
              >
                <ArrowLeftRight className="w-4 h-4" />
                Flip Card
              </button>
              <button
                onClick={() => triggerFlip('h')}
                className="px-4 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm font-medium hover:bg-indigo/20 hover:border-cyan/50 transition-all flex items-center gap-2"
              >
                <ArrowUpDown className="w-4 h-4" />
                Spin 360°
              </button>
            </div>

            <p className="text-center text-muted text-xs mt-4 uppercase tracking-wider">
              Click card to flip • Images managed via Admin Panel
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
