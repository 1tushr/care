import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Carex Pest Control - Professional Pest Management Services',
  description: 'Expert pest control services for homes and businesses. Safe, effective, and reliable solutions for all your pest problems.',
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
