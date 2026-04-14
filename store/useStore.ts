import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Video, Testimonial, ContactSubmission, SiteContent, AdminState } from '@/types'

interface StoreState extends AdminState {
  // Content
  videos: Video[]
  testimonials: Testimonial[]
  contacts: ContactSubmission[]
  content: SiteContent
  
  // Actions
  setAuthenticated: (value: boolean) => void
  setCurrentUser: (user: string | null) => void
  
  // Video actions
  addVideo: (video: Omit<Video, 'id'>) => void
  removeVideo: (id: string) => void
  updateVideo: (id: string, video: Partial<Video>) => void
  
  // Testimonial actions
  addTestimonial: (testimonial: Omit<Testimonial, 'id' | 'initial'>) => void
  removeTestimonial: (id: string) => void
  updateTestimonial: (id: string, testimonial: Partial<Testimonial>) => void
  
  // Contact actions
  addContact: (contact: Omit<ContactSubmission, 'id' | 'time'>) => void
  clearContacts: () => void
  
  // Content actions
  updateHero: (hero: Partial<SiteContent['hero']>) => void
  updateServices: (services: Partial<SiteContent['services']>) => void
  updatePricing: (pricing: Partial<SiteContent['pricing']>) => void
  updateContact: (contact: Partial<SiteContent['contact']>) => void
  updateFlipCard: (flipCard: Partial<SiteContent['flipCard']>) => void
  updateSEO: (seo: Partial<SiteContent['seo']>) => void
  updateSocial: (social: Partial<SiteContent['social']>) => void
  updateFooter: (footer: Partial<SiteContent['footer']>) => void
  updateContent: (content: Partial<SiteContent>) => void
}

const defaultContent: SiteContent = {
  hero: {
    badge: 'Premium Creative Studio',
    title: ['We Craft', 'Visual Stories', 'That Convert.'],
    subtitle: 'Expert video editing, cinematic color grading, and stunning graphic design — built for brands that demand excellence.',
  },
  services: {
    videoEditing: {
      title: 'Video Editing',
      description: 'Professional-grade editing that transforms raw footage into compelling narratives.',
      features: ['Core Editing & Assembly', 'Cinematic Color Grading', 'Audio Design & SFX', 'Motion Graphics & Titles', 'VFX & Green Screen'],
    },
    graphicDesign: {
      title: 'Graphic Design',
      description: 'Visual design that elevates your brand identity and captures attention instantly.',
      features: ['Poster & Ad Design', 'Branding & Logo Creation', 'Publication Design', 'Packaging Design', 'UI/UX Interface Design'],
    },
    photoRetouching: {
      title: 'Photo Retouching',
      description: 'Pixel-perfect photo enhancement that makes your images look extraordinary.',
      features: ['Skin & Portrait Retouching', 'Background Replacement', 'Color Correction', 'Product Photo Enhancement', 'Composite Artwork'],
    },
  },
  pricing: {
    starter: 15,
    professional: 40,
    premium: 85,
  },
  contact: {
    email: 'sehansameera46@gmail.com',
    whatsapp: '+94 720802267',
    responseTime: 'Within 2 Hours',
  },
  flipCard: {
    frontImage: '/assets/front.png',
    frontTitle: 'Cinematic Post-Production',
    frontDescription: 'Expert video editing and cinematic color grading that transforms your raw footage into masterpieces.',
    backImage: '/assets/back.png',
    backTitle: 'Premium Branding Solutions',
    backDescription: 'Bespoke graphic design and brand identity development that ensures your business stands out.',
  },
  seo: {
    title: 'The Design Lab — Creative Studio',
    description: 'The Design Lab — Premium Video Editing & Graphic Design Studio. 200+ Projects, 50+ Happy Clients.',
    keywords: 'video editing, graphic design, branding, color grading, motion graphics',
  },
  social: {
    youtube: '#',
    facebook: '#',
    instagram: '#',
  },
  footer: {
    tagline: 'Premium creative studio specializing in video editing and graphic design that drives real results.',
    copyrightYear: 2026,
  },
}

const defaultTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Aria Chen',
    role: 'Creative Director, NovaBrand',
    text: 'The Design Lab transformed our brand video into something truly cinematic. The color grading alone was worth every penny. Exceptional attention to detail.',
    rating: 5,
    initial: 'A',
  },
  {
    id: '2',
    name: 'Marcus Webb',
    role: 'Founder, Pulse Media',
    text: "We've worked with a lot of editors, but nobody captures the essence of a brand story the way The Design Lab does. Delivery was fast and quality was outstanding.",
    rating: 5,
    initial: 'M',
  },
  {
    id: '3',
    name: 'Sofia Reyes',
    role: 'Marketing Head, Zeno Co.',
    text: 'From logo design to a full ad campaign — they handled everything flawlessly. The team is incredibly responsive and the output exceeds expectations every time.',
    rating: 5,
    initial: 'S',
  },
  {
    id: '4',
    name: 'James Park',
    role: 'Youtuber, 500K Subs',
    text: 'My channel exploded after switching to The Design Lab for thumbnails and video edits. The production value went from amateur to professional overnight.',
    rating: 5,
    initial: 'J',
  },
]

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      // Admin state
      isAuthenticated: false,
      currentUser: null,
      
      // Content
      videos: [],
      testimonials: defaultTestimonials,
      contacts: [],
      content: defaultContent,
      
      // Admin actions
      setAuthenticated: (value) => set({ isAuthenticated: value }),
      setCurrentUser: (user) => set({ currentUser: user }),
      
      // Video actions
      addVideo: (video) =>
        set((state) => ({
          videos: [...state.videos, { ...video, id: Math.random().toString(36).substring(2) }],
        })),
      removeVideo: (id) =>
        set((state) => ({
          videos: state.videos.filter((v) => v.id !== id),
        })),
      updateVideo: (id, video) =>
        set((state) => ({
          videos: state.videos.map((v) => (v.id === id ? { ...v, ...video } : v)),
        })),
      
      // Testimonial actions
      addTestimonial: (testimonial) =>
        set((state) => ({
          testimonials: [
            ...state.testimonials,
            {
              ...testimonial,
              id: Math.random().toString(36).substring(2),
              initial: testimonial.name[0],
            },
          ],
        })),
      removeTestimonial: (id) =>
        set((state) => ({
          testimonials: state.testimonials.filter((t) => t.id !== id),
        })),
      updateTestimonial: (id, testimonial) =>
        set((state) => ({
          testimonials: state.testimonials.map((t) =>
            t.id === id ? { ...t, ...testimonial, initial: testimonial.name?.[0] || t.initial } : t
          ),
        })),
      
      // Contact actions
      addContact: (contact) =>
        set((state) => ({
          contacts: [
            ...state.contacts,
            {
              ...contact,
              id: Math.random().toString(36).substring(2),
              time: new Date().toLocaleString(),
            },
          ],
        })),
      clearContacts: () => set({ contacts: [] }),
      
      // Content actions
      updateHero: (hero) =>
        set((state) => ({
          content: { ...state.content, hero: { ...state.content.hero, ...hero } },
        })),
      updateServices: (services) =>
        set((state) => ({
          content: {
            ...state.content,
            services: { ...state.content.services, ...services },
          },
        })),
      updatePricing: (pricing) =>
        set((state) => ({
          content: { ...state.content, pricing: { ...state.content.pricing, ...pricing } },
        })),
      updateContact: (contact) =>
        set((state) => ({
          content: { ...state.content, contact: { ...state.content.contact, ...contact } },
        })),
      updateFlipCard: (flipCard) =>
        set((state) => ({
          content: { ...state.content, flipCard: { ...state.content.flipCard, ...flipCard } },
        })),
      updateSEO: (seo) =>
        set((state) => ({
          content: { ...state.content, seo: { ...state.content.seo, ...seo } },
        })),
      updateSocial: (social) =>
        set((state) => ({
          content: { ...state.content, social: { ...state.content.social, ...social } },
        })),
      updateFooter: (footer) =>
        set((state) => ({
          content: { ...state.content, footer: { ...state.content.footer, ...footer } },
        })),
      updateContent: (content) =>
        set((state) => ({
          content: { ...state.content, ...content },
        })),
    }),
    {
      name: 'design-lab-storage',
      partialize: (state) => ({
        videos: state.videos,
        testimonials: state.testimonials,
        contacts: state.contacts,
        content: state.content,
        isAuthenticated: state.isAuthenticated,
        currentUser: state.currentUser,
      }),
    }
  )
)
