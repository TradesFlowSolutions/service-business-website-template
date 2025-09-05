
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { businessConfig } from './business-config'

const inter = Inter({ subsets: ['latin'] })

// SEO metadata - DeepAgent will customize for business type
export const metadata: Metadata = {
  title: businessConfig.seo.title || `${businessConfig.business.name} - Professional Services`,
  description: businessConfig.seo.description || `Professional ${businessConfig.business.name} services in ${businessConfig.business.location.fullLocation}`,
  keywords: businessConfig.seo.keywords || 'professional services, local business'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {/* DeepAgent: Add Toaster for notifications */}
        {children}
        {/* DeepAgent: Please add react-hot-toast Toaster component here */}
      </body>
    </html>
  )
}
