export interface Video {
  id: string
  type: 'youtube' | 'facebook'
  videoId: string
  label: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  text: string
  rating: number
  initial: string
}

export interface ContactSubmission {
  id: string
  name: string
  email: string
  service?: string
  message: string
  time: string
}

export interface FlipCard {
  frontImage: string
  frontTitle: string
  frontDescription: string
  backImage: string
  backTitle: string
  backDescription: string
}

export interface SiteContent {
  hero: {
    badge: string
    title: string[]
    subtitle: string
  }
  services: {
    videoEditing: {
      title: string
      description: string
      features: string[]
    }
    graphicDesign: {
      title: string
      description: string
      features: string[]
    }
    photoRetouching: {
      title: string
      description: string
      features: string[]
    }
  }
  pricing: {
    starter: number
    professional: number
    premium: number
  }
  contact: {
    email: string
    whatsapp: string
    responseTime: string
  }
  flipCard: FlipCard
  seo: {
    title: string
    description: string
    keywords: string
  }
  social: {
    youtube: string
    facebook: string
    instagram: string
  }
  footer: {
    tagline: string
    copyrightYear: number
  }
}

export interface AdminState {
  isAuthenticated: boolean
  currentUser: string | null
}
