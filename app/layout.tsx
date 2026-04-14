import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Design Lab — Creative Studio',
  description: 'Premium Video Editing & Graphic Design Studio. 200+ Projects, 50+ Happy Clients.',
  keywords: 'video editing, graphic design, branding, color grading, motion graphics',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
