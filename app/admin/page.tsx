'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  FileText,
  Image,
  Video,
  Settings,
  LogOut,
  X,
  Zap,
  Save,
  Plus,
  Trash2,
  Eye,
  Globe,
  Mail,
  Phone,
  DollarSign,
  Users,
  Star,
  AlertCircle,
  CheckCircle,
  ChevronRight,
  RefreshCw,
  Sparkles,
  Palette,
  Type,
  Hash,
  Link,
  Monitor,
  Briefcase,
  Clock,
  Edit3,
  RotateCw,
} from 'lucide-react'
import { logout } from '@/lib/auth'
import { useStore } from '@/store/useStore'
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut'
import { cn } from '@/lib/utils'

type TabType = 'dashboard' | 'content' | 'media' | 'flipcard' | 'testimonials' | 'settings'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard')
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const router = useRouter()
  
  const {
    videos,
    testimonials,
    contacts,
    content,
    addVideo,
    removeVideo,
    addTestimonial,
    removeTestimonial,
    updateHero,
    updatePricing,
    updateContact,
    updateFlipCard,
    updateSEO,
    updateFooter,
    clearContacts,
  } = useStore()

  // Keyboard shortcuts
  useKeyboardShortcut({
    key: 'Escape',
    callback: () => {
      if (activeTab !== 'dashboard') setActiveTab('dashboard')
    },
  })

  useKeyboardShortcut({
    key: '1',
    ctrl: true,
    callback: () => setActiveTab('dashboard'),
  })

  useKeyboardShortcut({
    key: '2',
    ctrl: true,
    callback: () => setActiveTab('content'),
  })

  useKeyboardShortcut({
    key: '3',
    ctrl: true,
    callback: () => setActiveTab('media'),
  })

  useKeyboardShortcut({
    key: '4',
    ctrl: true,
    callback: () => setActiveTab('flipcard'),
  })

  useKeyboardShortcut({
    key: 's',
    ctrl: true,
    callback: () => showToast('All changes auto-saved!', 'success'),
  })

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleLogout = () => {
    logout()
    router.push('/admin/login')
  }

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, shortcut: 'Ctrl+1' },
    { id: 'content', label: 'Content', icon: FileText, shortcut: 'Ctrl+2' },
    { id: 'media', label: 'Media Hub', icon: Video, shortcut: 'Ctrl+3' },
    { id: 'flipcard', label: 'Flip Card', icon: RotateCw, shortcut: 'Ctrl+4' },
    { id: 'testimonials', label: 'Testimonials', icon: Users, shortcut: null },
    { id: 'settings', label: 'Settings', icon: Settings, shortcut: null },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo/10 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-cyan/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[130px]" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-panel">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo to-cyan flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-syne font-extrabold text-lg flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan" />
                Samiya Vault
                <span className="text-muted font-normal text-sm hidden sm:inline">— Content Management</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/')}
              className="px-4 py-2 text-sm text-muted hover:text-white transition-colors flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              <span className="hidden sm:inline">View Site</span>
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm hover:bg-red-500/20 transition-all flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-6">
        <div className="max-w-[1400px] mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={cn(
                  'admin-tab flex items-center gap-2',
                  activeTab === tab.id && 'active'
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {tab.shortcut && (
                  <span className="hidden lg:inline-block px-1.5 py-0.5 bg-white/10 rounded text-[10px] text-muted ml-1">
                    {tab.shortcut}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'dashboard' && <DashboardTab videos={videos.length} testimonials={testimonials.length} contacts={contacts.length} />}
              {activeTab === 'content' && <ContentTab content={content} updateHero={updateHero} updatePricing={updatePricing} updateSEO={updateSEO} showToast={showToast} />}
              {activeTab === 'media' && <MediaTab videos={videos} addVideo={addVideo} removeVideo={removeVideo} showToast={showToast} />}
              {activeTab === 'flipcard' && <FlipCardTab content={content} updateFlipCard={updateFlipCard} showToast={showToast} />}
              {activeTab === 'testimonials' && <TestimonialsTab testimonials={testimonials} addTestimonial={addTestimonial} removeTestimonial={removeTestimonial} showToast={showToast} />}
              {activeTab === 'settings' && <SettingsTab content={content} updateContact={updateContact} updateFooter={updateFooter} contacts={contacts} clearContacts={clearContacts} showToast={showToast} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            className={cn(
              'fixed bottom-6 right-6 px-6 py-4 rounded-xl backdrop-blur-[10px] z-50 flex items-center gap-3',
              toast.type === 'success'
                ? 'bg-cyan/15 border border-cyan/30 text-cyan'
                : 'bg-red-500/15 border border-red-500/30 text-red-400'
            )}
          >
            {toast.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Dashboard Tab
function DashboardTab({ videos, testimonials, contacts }: { videos: number; testimonials: number; contacts: number }) {
  const stats = [
    { label: 'Total Projects', value: '200+', icon: Briefcase, color: 'text-indigo' },
    { label: 'Happy Clients', value: '50+', icon: Users, color: 'text-cyan' },
    { label: 'Star Rating', value: '5★', icon: Star, color: 'text-yellow-400' },
    { label: 'Videos', value: videos.toString(), icon: Video, color: 'text-purple-400' },
    { label: 'Testimonials', value: testimonials.toString(), icon: MessageSquare, color: 'text-pink-400' },
    { label: 'Contact Submissions', value: contacts.toString(), icon: Mail, color: 'text-green-400' },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="admin-card text-center">
            <stat.icon className={cn('w-6 h-6 mx-auto mb-3', stat.color)} />
            <div className="font-syne text-2xl font-extrabold text-white mb-1">{stat.value}</div>
            <div className="text-xs text-muted uppercase tracking-wider">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="admin-card">
          <h3 className="font-syne font-bold text-lg mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan" />
            Quick Actions
          </h3>
          <div className="space-y-3">
            <QuickAction href="/admin?tab=content" icon={Edit3} label="Edit Hero Content" desc="Update main page text" />
            <QuickAction href="/admin?tab=media" icon={Video} label="Manage Videos" desc={`${videos} videos in portfolio`} />
            <QuickAction href="/admin?tab=flipcard" icon={RotateCw} label="Update Flip Card" desc="Change 3D card images" />
            <QuickAction href="/admin?tab=settings" icon={DollarSign} label="Update Pricing" desc="Modify service costs" />
          </div>
        </div>

        <div className="admin-card">
          <h3 className="font-syne font-bold text-lg mb-4 flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-cyan" />
            Keyboard Shortcuts
          </h3>
          <div className="space-y-2 text-sm">
            <Shortcut keys={['Ctrl', '1']} desc="Dashboard" />
            <Shortcut keys={['Ctrl', '2']} desc="Content Editor" />
            <Shortcut keys={['Ctrl', '3']} desc="Media Hub" />
            <Shortcut keys={['Ctrl', '4']} desc="Flip Card Editor" />
            <Shortcut keys={['Ctrl', 'S']} desc="Trigger Save Toast" />
            <Shortcut keys={['Esc']} desc="Back to Dashboard" />
          </div>
        </div>
      </div>
    </div>
  )
}

// Content Tab
function ContentTab({
  content,
  updateHero,
  updatePricing,
  updateSEO,
  showToast,
}: {
  content: any
  updateHero: (h: any) => void
  updatePricing: (p: any) => void
  updateSEO: (s: any) => void
  showToast: (m: string, t: any) => void
}) {
  const [heroBadge, setHeroBadge] = useState(content.hero.badge)
  const [heroSubtitle, setHeroSubtitle] = useState(content.hero.subtitle)
  const [pricingStarter, setPricingStarter] = useState(content.pricing.starter)
  const [pricingPro, setPricingPro] = useState(content.pricing.professional)
  const [pricingPremium, setPricingPremium] = useState(content.pricing.premium)
  const [seoTitle, setSeoTitle] = useState(content.seo.title)
  const [seoDesc, setSeoDesc] = useState(content.seo.description)
  const [seoKeywords, setSeoKeywords] = useState(content.seo.keywords)

  const saveHero = () => {
    updateHero({ badge: heroBadge, subtitle: heroSubtitle })
    showToast('Hero content updated!', 'success')
  }

  const savePricing = () => {
    updatePricing({ starter: pricingStarter, professional: pricingPro, premium: pricingPremium })
    showToast('Pricing updated!', 'success')
  }

  const saveSEO = () => {
    updateSEO({ title: seoTitle, description: seoDesc, keywords: seoKeywords })
    showToast('SEO settings saved!', 'success')
  }

  return (
    <div className="admin-grid">
      <div className="admin-card md:col-span-2">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <Type className="w-4 h-4" />
          Hero Section
        </h3>
        <div className="space-y-4">
          <div className="admin-field">
            <label>Badge Text</label>
            <input
              type="text"
              value={heroBadge}
              onChange={(e) => setHeroBadge(e.target.value)}
              className="input-glass"
            />
          </div>
          <div className="admin-field">
            <label>Subtitle</label>
            <textarea
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              className="input-glass min-h-[80px]"
            />
          </div>
          <button onClick={saveHero} className="btn-primary text-sm py-2 px-4">
            <Save className="w-4 h-4 inline mr-2" />
            Save Hero
          </button>
        </div>
      </div>

      <div className="admin-card">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <DollarSign className="w-4 h-4" />
          Pricing
        </h3>
        <div className="space-y-4">
          <div className="admin-field">
            <label>Starter ($)</label>
            <input
              type="number"
              value={pricingStarter}
              onChange={(e) => setPricingStarter(Number(e.target.value))}
              className="input-glass"
            />
          </div>
          <div className="admin-field">
            <label>Professional ($)</label>
            <input
              type="number"
              value={pricingPro}
              onChange={(e) => setPricingPro(Number(e.target.value))}
              className="input-glass"
            />
          </div>
          <div className="admin-field">
            <label>Premium ($)</label>
            <input
              type="number"
              value={pricingPremium}
              onChange={(e) => setPricingPremium(Number(e.target.value))}
              className="input-glass"
            />
          </div>
          <button onClick={savePricing} className="btn-primary text-sm py-2 px-4 w-full">
            <Save className="w-4 h-4 inline mr-2" />
            Update Pricing
          </button>
        </div>
      </div>

      <div className="admin-card md:col-span-3">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <Globe className="w-4 h-4" />
          SEO Settings
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="admin-field">
            <label>Page Title</label>
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className="input-glass"
            />
          </div>
          <div className="admin-field md:col-span-2">
            <label>Meta Description</label>
            <textarea
              value={seoDesc}
              onChange={(e) => setSeoDesc(e.target.value)}
              className="input-glass min-h-[60px]"
            />
          </div>
          <div className="admin-field md:col-span-3">
            <label>Keywords (comma-separated)</label>
            <input
              type="text"
              value={seoKeywords}
              onChange={(e) => setSeoKeywords(e.target.value)}
              className="input-glass"
            />
          </div>
        </div>
        <button onClick={saveSEO} className="btn-primary text-sm py-2 px-4 mt-4">
          <Save className="w-4 h-4 inline mr-2" />
          Save SEO Settings
        </button>
      </div>
    </div>
  )
}

// Media Tab
function MediaTab({
  videos,
  addVideo,
  removeVideo,
  showToast,
}: {
  videos: any[]
  addVideo: (v: any) => void
  removeVideo: (id: string) => void
  showToast: (m: string, t: any) => void
}) {
  const [ytUrl, setYtUrl] = useState('')
  const [ytLabel, setYtLabel] = useState('')
  const [fbUrl, setFbUrl] = useState('')
  const [fbLabel, setFbLabel] = useState('')

  const handleAddYouTube = () => {
    if (!ytUrl) return
    let videoId = ytUrl
    const match = ytUrl.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/)
    if (match) videoId = match[1]
    
    addVideo({ type: 'youtube', videoId, label: ytLabel || videoId })
    setYtUrl('')
    setYtLabel('')
    showToast('YouTube video added!', 'success')
  }

  const handleAddFacebook = () => {
    if (!fbUrl) return
    addVideo({ type: 'facebook', videoId: fbUrl, label: fbLabel || 'Facebook Video' })
    setFbUrl('')
    setFbLabel('')
    showToast('Facebook video added!', 'success')
  }

  return (
    <div className="admin-grid">
      <div className="admin-card">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <Video className="w-4 h-4" />
          Add YouTube Video
        </h3>
        <div className="space-y-4">
          <div className="admin-field">
            <label>YouTube URL or ID</label>
            <input
              type="text"
              value={ytUrl}
              onChange={(e) => setYtUrl(e.target.value)}
              className="input-glass"
              placeholder="https://youtube.com/watch?v=..."
            />
          </div>
          <div className="admin-field">
            <label>Label</label>
            <input
              type="text"
              value={ytLabel}
              onChange={(e) => setYtLabel(e.target.value)}
              className="input-glass"
              placeholder="e.g. Brand Campaign Reel"
            />
          </div>
          <button onClick={handleAddYouTube} className="btn-primary text-sm py-2 px-4 w-full">
            <Plus className="w-4 h-4 inline mr-2" />
            Add YouTube Video
          </button>
        </div>
      </div>

      <div className="admin-card">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <Video className="w-4 h-4" />
          Add Facebook Video
        </h3>
        <div className="space-y-4">
          <div className="admin-field">
            <label>Facebook Video URL</label>
            <input
              type="text"
              value={fbUrl}
              onChange={(e) => setFbUrl(e.target.value)}
              className="input-glass"
              placeholder="https://facebook.com/video/..."
            />
          </div>
          <div className="admin-field">
            <label>Label</label>
            <input
              type="text"
              value={fbLabel}
              onChange={(e) => setFbLabel(e.target.value)}
              className="input-glass"
              placeholder="e.g. Client Testimonial"
            />
          </div>
          <button onClick={handleAddFacebook} className="btn-primary text-sm py-2 px-4 w-full">
            <Plus className="w-4 h-4 inline mr-2" />
            Add Facebook Video
          </button>
        </div>
      </div>

      <div className="admin-card md:col-span-2 lg:col-span-2">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <Monitor className="w-4 h-4" />
          Current Videos ({videos.length})
        </h3>
        <div className="space-y-2 max-h-[400px] overflow-y-auto">
          {videos.length === 0 ? (
            <p className="text-muted text-center py-8">No videos added yet.</p>
          ) : (
            videos.map((video) => (
              <div
                key={video.id}
                className="flex items-center justify-between p-3 rounded-lg bg-white/[0.03] border border-white/[0.07]"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs px-2 py-1 rounded bg-indigo/20 text-cyan uppercase">
                    {video.type}
                  </span>
                  <span className="text-sm truncate max-w-[200px]">{video.label}</span>
                </div>
                <button
                  onClick={() => {
                    removeVideo(video.id)
                    showToast('Video removed', 'success')
                  }}
                  className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

// Flip Card Tab
function FlipCardTab({
  content,
  updateFlipCard,
  showToast,
}: {
  content: any
  updateFlipCard: (f: any) => void
  showToast: (m: string, t: any) => void
}) {
  const [frontImage, setFrontImage] = useState(content.flipCard.frontImage)
  const [frontTitle, setFrontTitle] = useState(content.flipCard.frontTitle)
  const [frontDesc, setFrontDesc] = useState(content.flipCard.frontDescription)
  const [backImage, setBackImage] = useState(content.flipCard.backImage)
  const [backTitle, setBackTitle] = useState(content.flipCard.backTitle)
  const [backDesc, setBackDesc] = useState(content.flipCard.backDescription)

  const saveFlipCard = () => {
    updateFlipCard({
      frontImage,
      frontTitle,
      frontDescription: frontDesc,
      backImage,
      backTitle,
      backDescription: backDesc,
    })
    showToast('Flip card updated!', 'success')
  }

  return (
    <div className="admin-grid">
      <div className="admin-card">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <Image className="w-4 h-4" />
          Front Side
        </h3>
        <div className="space-y-4">
          <div className="admin-field">
            <label>Image URL</label>
            <input
              type="text"
              value={frontImage}
              onChange={(e) => setFrontImage(e.target.value)}
              className="input-glass"
              placeholder="/assets/front.png"
            />
          </div>
          <div className="admin-field">
            <label>Title</label>
            <input
              type="text"
              value={frontTitle}
              onChange={(e) => setFrontTitle(e.target.value)}
              className="input-glass"
            />
          </div>
          <div className="admin-field">
            <label>Description</label>
            <textarea
              value={frontDesc}
              onChange={(e) => setFrontDesc(e.target.value)}
              className="input-glass min-h-[80px]"
            />
          </div>
        </div>
        {frontImage && (
          <div className="mt-4 rounded-lg overflow-hidden border border-white/[0.1]">
            <img src={frontImage} alt="Front preview" className="w-full h-40 object-cover" />
          </div>
        )}
      </div>

      <div className="admin-card">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <RotateCw className="w-4 h-4" />
          Back Side
        </h3>
        <div className="space-y-4">
          <div className="admin-field">
            <label>Image URL</label>
            <input
              type="text"
              value={backImage}
              onChange={(e) => setBackImage(e.target.value)}
              className="input-glass"
              placeholder="/assets/back.png"
            />
          </div>
          <div className="admin-field">
            <label>Title</label>
            <input
              type="text"
              value={backTitle}
              onChange={(e) => setBackTitle(e.target.value)}
              className="input-glass"
            />
          </div>
          <div className="admin-field">
            <label>Description</label>
            <textarea
              value={backDesc}
              onChange={(e) => setBackDesc(e.target.value)}
              className="input-glass min-h-[80px]"
            />
          </div>
        </div>
        {backImage && (
          <div className="mt-4 rounded-lg overflow-hidden border border-white/[0.1]">
            <img src={backImage} alt="Back preview" className="w-full h-40 object-cover" />
          </div>
        )}
      </div>

      <div className="admin-card md:col-span-2">
        <button onClick={saveFlipCard} className="btn-primary w-full py-3">
          <Save className="w-4 h-4 inline mr-2" />
          Save Flip Card Changes
        </button>
        <p className="text-muted text-xs mt-3 text-center">
          Changes will be reflected immediately on the main site
        </p>
      </div>
    </div>
  )
}

// Testimonials Tab
function TestimonialsTab({
  testimonials,
  addTestimonial,
  removeTestimonial,
  showToast,
}: {
  testimonials: any[]
  addTestimonial: (t: any) => void
  removeTestimonial: (id: string) => void
  showToast: (m: string, t: any) => void
}) {
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [text, setText] = useState('')
  const [rating, setRating] = useState(5)

  const handleAdd = () => {
    if (!name || !text) return
    addTestimonial({ name, role, text, rating })
    setName('')
    setRole('')
    setText('')
    setRating(5)
    showToast('Testimonial added!', 'success')
  }

  return (
    <div className="admin-grid">
      <div className="admin-card">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Testimonial
        </h3>
        <div className="space-y-4">
          <div className="admin-field">
            <label>Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-glass" />
          </div>
          <div className="admin-field">
            <label>Role / Company</label>
            <input type="text" value={role} onChange={(e) => setRole(e.target.value)} className="input-glass" />
          </div>
          <div className="admin-field">
            <label>Testimonial</label>
            <textarea value={text} onChange={(e) => setText(e.target.value)} className="input-glass min-h-[100px]" />
          </div>
          <div className="admin-field">
            <label>Rating</label>
            <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="input-glass">
              <option value={5}>5 Stars</option>
              <option value={4}>4 Stars</option>
              <option value={3}>3 Stars</option>
            </select>
          </div>
          <button onClick={handleAdd} className="btn-primary w-full text-sm py-2">
            <Plus className="w-4 h-4 inline mr-2" />
            Add Testimonial
          </button>
        </div>
      </div>

      <div className="admin-card md:col-span-2">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <Users className="w-4 h-4" />
          Current Testimonials ({testimonials.length})
        </h3>
        <div className="space-y-3 max-h-[500px] overflow-y-auto">
          {testimonials.map((t) => (
            <div key={t.id} className="p-4 rounded-lg bg-white/[0.03] border border-white/[0.07]">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{t.name}</span>
                    <span className="text-muted text-sm">— {t.role}</span>
                  </div>
                  <div className="text-yellow-400 text-sm mb-2">{'★'.repeat(t.rating)}</div>
                  <p className="text-sm text-white/70 italic">"{t.text}"</p>
                </div>
                <button
                  onClick={() => {
                    removeTestimonial(t.id)
                    showToast('Testimonial removed', 'success')
                  }}
                  className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Settings Tab
function SettingsTab({
  content,
  updateContact,
  updateFooter,
  contacts,
  clearContacts,
  showToast,
}: {
  content: any
  updateContact: (c: any) => void
  updateFooter: (f: any) => void
  contacts: any[]
  clearContacts: () => void
  showToast: (m: string, t: any) => void
}) {
  const [email, setEmail] = useState(content.contact.email)
  const [whatsapp, setWhatsapp] = useState(content.contact.whatsapp)
  const [tagline, setTagline] = useState(content.footer.tagline)
  const [year, setYear] = useState(content.footer.copyrightYear)

  const saveContact = () => {
    updateContact({ email, whatsapp })
    showToast('Contact info updated!', 'success')
  }

  const saveFooter = () => {
    updateFooter({ tagline, copyrightYear: year })
    showToast('Footer settings saved!', 'success')
  }

  return (
    <div className="admin-grid">
      <div className="admin-card">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <Mail className="w-4 h-4" />
          Contact Settings
        </h3>
        <div className="space-y-4">
          <div className="admin-field">
            <label>Email Address</label>
            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} className="input-glass" />
          </div>
          <div className="admin-field">
            <label>WhatsApp Number</label>
            <input type="text" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className="input-glass" />
          </div>
          <button onClick={saveContact} className="btn-primary w-full text-sm py-2">
            <Save className="w-4 h-4 inline mr-2" />
            Save Contact Info
          </button>
        </div>
      </div>

      <div className="admin-card">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <Type className="w-4 h-4" />
          Footer Settings
        </h3>
        <div className="space-y-4">
          <div className="admin-field">
            <label>Tagline</label>
            <textarea value={tagline} onChange={(e) => setTagline(e.target.value)} className="input-glass min-h-[80px]" />
          </div>
          <div className="admin-field">
            <label>Copyright Year</label>
            <input type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} className="input-glass" />
          </div>
          <button onClick={saveFooter} className="btn-primary w-full text-sm py-2">
            <Save className="w-4 h-4 inline mr-2" />
            Save Footer
          </button>
        </div>
      </div>

      <div className="admin-card">
        <h3 className="font-syne font-bold text-sm uppercase tracking-wider text-cyan mb-4 flex items-center gap-2">
          <Mail className="w-4 h-4" />
          Contact Submissions
        </h3>
        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {contacts.length === 0 ? (
            <p className="text-muted text-center py-4">No submissions yet.</p>
          ) : (
            contacts.slice(-5).reverse().map((c) => (
              <div key={c.id} className="p-3 rounded-lg bg-white/[0.03] text-sm">
                <div className="font-semibold text-white">{c.name}</div>
                <div className="text-muted text-xs">{c.service || 'General'} — {c.time}</div>
              </div>
            ))
          )}
        </div>
        {contacts.length > 0 && (
          <button
            onClick={() => {
              clearContacts()
              showToast('Contact log cleared', 'success')
            }}
            className="w-full mt-4 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors text-sm"
          >
            Clear All Submissions
          </button>
        )}
      </div>
    </div>
  )
}

// Helper Components
function QuickAction({ href, icon: Icon, label, desc }: { href: string; icon: any; label: string; desc: string }) {
  return (
    <a
      href={href}
      className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:bg-white/[0.06] hover:border-indigo/30 transition-all group"
    >
      <div className="w-10 h-10 rounded-lg bg-indigo/20 flex items-center justify-center group-hover:bg-indigo/30 transition-colors">
        <Icon className="w-5 h-5 text-cyan" />
      </div>
      <div className="flex-1">
        <div className="font-semibold text-sm">{label}</div>
        <div className="text-muted text-xs">{desc}</div>
      </div>
      <ChevronRight className="w-5 h-5 text-muted group-hover:text-cyan transition-colors" />
    </a>
  )
}

function Shortcut({ keys, desc }: { keys: string[]; desc: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-white/[0.05] last:border-0">
      <span className="text-muted">{desc}</span>
      <div className="flex gap-1">
        {keys.map((key) => (
          <kbd key={key} className="px-2 py-1 bg-white/10 rounded text-xs text-white">
            {key}
          </kbd>
        ))}
      </div>
    </div>
  )
}

function MessageSquare(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function Keyboard(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="M6 8h.01" />
      <path d="M10 8h.01" />
      <path d="M14 8h.01" />
      <path d="M18 8h.01" />
      <path d="M8 12h.01" />
      <path d="M12 12h.01" />
      <path d="M16 12h.01" />
      <path d="M7 16h10" />
    </svg>
  )
}
