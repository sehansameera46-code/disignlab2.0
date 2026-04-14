'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import BeforeAfter from '@/components/BeforeAfter'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  const router = useRouter()
  const { content } = useStore()

  // Keyboard shortcut to open admin vault - Ctrl+Shift+S (preserving original)
  useKeyboardShortcut({
    key: 'S',
    ctrl: true,
    shift: true,
    callback: () => {
      router.push('/admin/login')
    },
  })

  // Also allow Ctrl+Shift+A for alternative access
  useKeyboardShortcut({
    key: 'A',
    ctrl: true,
    shift: true,
    callback: () => {
      router.push('/admin/login')
    },
  })

  // Update page metadata from store
  useEffect(() => {
    document.title = content.seo.title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', content.seo.description)
    }
    const metaKeywords = document.querySelector('meta[name="keywords"]')
    if (metaKeywords) {
      metaKeywords.setAttribute('content', content.seo.keywords)
    }
  }, [content.seo])

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Mesh */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            x: [0, 60, -40, 0],
            y: [0, 40, 60, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo/20 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{
            x: [0, -30, 50, 0],
            y: [0, -50, 30, 0],
            scale: [1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: -8,
          }}
          className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-cyan/15 rounded-full blur-[130px]"
        />
        <motion.div
          animate={{
            x: [0, 40, -30, 0],
            y: [0, 30, -40, 0],
            scale: [1, 1.05, 0.98, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: -4,
          }}
          className="absolute -bottom-40 left-1/3 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[120px]"
        />
      </div>

      <Navigation />
      
      <div className="relative z-10">
        <Hero />
        <Stats />
        <Services />
        <Portfolio />
        <BeforeAfter />
        <Testimonials />
        <Pricing />
        <Contact />
        <Footer />
      </div>

      <WhatsAppButton />

      {/* Admin Access Hint - subtle indicator */}
      <div className="fixed bottom-4 left-4 z-40 opacity-0 hover:opacity-30 transition-opacity duration-300">
        <span className="text-[10px] text-muted uppercase tracking-widest">
          Press Ctrl+Shift+S for Admin
        </span>
      </div>
    </main>
  )
}
