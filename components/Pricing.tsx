'use client'

import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Check } from 'lucide-react'

const plans = [
  {
    key: 'starter',
    name: 'Starter',
    period: 'per project',
    featured: false,
    features: [
      'Basic Video Edit (up to 3 min)',
      '1 Revision Round',
      'HD Export (1080p)',
      '3-Day Delivery',
    ],
  },
  {
    key: 'professional',
    name: 'Professional',
    period: 'per project',
    featured: true,
    features: [
      'Advanced Editing (up to 10 min)',
      'Color Grading + SFX',
      '3 Revision Rounds',
      '4K Export',
      'Motion Graphics',
      '2-Day Delivery',
    ],
  },
  {
    key: 'premium',
    name: 'Premium',
    period: 'per project',
    featured: false,
    features: [
      'Full Production Package',
      'VFX & Green Screen',
      'Unlimited Revisions',
      '4K/6K Export',
      'Priority Support',
      '24hr Rush Available',
    ],
  },
]

export default function Pricing() {
  const { content } = useStore()
  const { pricing } = content

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-tag">Investment</span>
          <h2 className="font-syne text-4xl sm:text-5xl font-extrabold mt-4 mb-4">Transparent Pricing</h2>
          <p className="text-muted max-w-lg mx-auto">
            No hidden fees. Choose the plan that fits your project scope.
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`glass p-8 text-center relative overflow-hidden ${
                plan.featured ? 'border-indigo/40 bg-indigo/[0.08]' : ''
              }`}
            >
              {plan.featured && (
                <div className="absolute top-0 left-0 right-0 py-2 bg-gradient-to-r from-indigo to-cyan text-xs font-semibold uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <div className={`${plan.featured ? 'mt-6' : ''}`}>
                <h3 className="text-white/70 font-semibold mb-4">{plan.name}</h3>
                
                <div className="font-syne text-5xl font-extrabold mb-2">
                  <sup className="text-2xl">$</sup>
                  {pricing[plan.key as keyof typeof pricing]}
                  {plan.key === 'premium' && <span className="text-2xl">+</span>}
                </div>
                
                <div className="text-muted text-sm mb-8">{plan.period}</div>

                <ul className="space-y-4 text-left mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-white/70">
                      <span className="w-5 h-5 rounded-full bg-cyan/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-cyan" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block w-full py-3 rounded-full font-medium text-sm transition-all ${
                    plan.featured
                      ? 'bg-gradient-to-r from-indigo to-cyan text-white hover:shadow-[0_10px_30px_rgba(79,70,229,0.4)]'
                      : 'border border-white/15 text-white hover:border-cyan hover:text-cyan'
                  }`}
                >
                  {plan.key === 'premium' ? 'Contact for Quote' : plan.featured ? 'Choose Professional' : 'Get Started'}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
