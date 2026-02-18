import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Akash Patel — Full Stack Developer',
  description: 'BCA Student | Full Stack Developer | Backend Engineer | 2+ Years Coding Experience',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="noise grid-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        {children}
      </body>
    </html>
  )
}