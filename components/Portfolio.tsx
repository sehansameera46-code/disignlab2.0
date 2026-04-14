'use client'

import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'

export default function Portfolio() {
  const { videos } = useStore()

  const getEmbedUrl = (video: { type: string; videoId: string }) => {
    if (video.type === 'youtube') {
      return `https://www.youtube.com/embed/${video.videoId}?rel=0&modestbranding=1`
    }
    return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(video.videoId)}&show_text=false&width=560`
  }

  return (
    <section id="portfolio" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-tag">Our Work</span>
          <h2 className="font-syne text-4xl sm:text-5xl font-extrabold mt-4 mb-4">Featured Projects</h2>
          <p className="text-muted max-w-lg mx-auto">
            A curated selection of recent projects that showcase our creative range.
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.length === 0 ? (
            <div className="md:col-span-2 lg:col-span-3 text-center py-16">
              <p className="text-muted text-lg">No videos added yet. Use the admin panel to add videos.</p>
            </div>
          ) : (
            videos.map((video, i) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group relative aspect-video rounded-2xl overflow-hidden bg-black/50 border border-white/[0.06]"
              >
                <iframe
                  src={getEmbedUrl(video)}
                  className="absolute inset-0 w-full h-full transition-transform duration-500 group-hover:scale-105"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-sm font-medium">{video.label}</span>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
