import type { Metadata } from 'next'
import { Inter_Tight, Geist_Mono } from 'next/font/google'
import './globals.css'

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  weight: ['700'], // Bold für Headlines
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Code is just another Layer',
  description: 'The Human Layer Studio Guide – Swiss Modernism Tutorial',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className={`${interTight.variable} ${geistMono.variable}`}>
      <body className="bg-off-white text-deep-black antialiased">
        {children}
      </body>
    </html>
  )
}
