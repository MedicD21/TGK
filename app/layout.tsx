import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Chatbot from '@/components/Chatbot'

export const metadata: Metadata = {
  title: 'The Good Kitchen Project | Feeding Community, Building Dignity',
  description: 'High-quality, chef-prepared meals for families in need. Partnering with local chefs to create dignity, nourishment, and community through food.',
  keywords: ['nonprofit', 'food security', 'chef', 'community', 'meals', 'dignity'],
  authors: [{ name: 'The Good Kitchen Project' }],
  openGraph: {
    title: 'The Good Kitchen Project',
    description: 'Feeding Community, Building Dignity',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  )
}
