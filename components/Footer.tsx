'use client'

import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { useState } from 'react'

export default function Footer() {
  const { content } = useStore()
  const { footer, social } = content
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className="border-t border-white/[0.06] pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="font-syne font-extrabold text-xl mb-4">
              <span className="bg-gradient-to-r from-white to-cyan bg-clip-text text-transparent">
                The Design Lab
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed mb-6">
              {footer.tagline}
            </p>
            <div className="flex gap-3">
              <a
                href={social.youtube}
                className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center hover:bg-indigo/20 hover:border-indigo/40 transition-all"
                aria-label="YouTube"
              >
                ▶
              </a>
              <a
                href={social.facebook}
                className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center hover:bg-indigo/20 hover:border-indigo/40 transition-all"
                aria-label="Facebook"
              >
                f
              </a>
              <a
                href={social.instagram}
                className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center hover:bg-indigo/20 hover:border-indigo/40 transition-all"
                aria-label="Instagram"
              >
                ◉
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-syne font-bold text-sm uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-muted text-sm hover:text-cyan transition-colors">
                  Video Editing
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted text-sm hover:text-cyan transition-colors">
                  Color Grading
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted text-sm hover:text-cyan transition-colors">
                  Graphic Design
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted text-sm hover:text-cyan transition-colors">
                  Photo Retouching
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-muted text-sm hover:text-cyan transition-colors">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-syne font-bold text-sm uppercase tracking-wider mb-4">Newsletter</h4>
            <p className="text-muted text-sm mb-4">
              Get exclusive offers and creative tips delivered monthly.
            </p>
            <form onSubmit={handleSubscribe} className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-4 py-2 bg-white/[0.04] border border-white/[0.1] rounded-l-full text-sm outline-none focus:border-indigo transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-2 bg-gradient-to-r from-indigo to-cyan rounded-r-full text-sm font-medium text-white"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-cyan text-xs mt-2"
              >
                ✓ Subscribed!
              </motion.p>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs">
            © {footer.copyrightYear} The Design Lab. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Built with passion for creators
          </p>
        </div>
      </div>
    </footer>
  )
}
