import './globals.css'
import Header from '../components/layout/Header/Header'
import Footer from '../components/layout/Footer/Footer'
import React from 'react'

export const metadata = {
  title: 'Wavelox — Cinematography',
  description: 'Cinematic production, directing, and post production'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

