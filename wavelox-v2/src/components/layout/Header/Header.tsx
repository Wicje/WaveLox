import Navigation from './Navigation'
import React from 'react'

export default function Header() {
  return (
    <header className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[min(1100px,94%)] rounded-2xl bg-gradient-to-b from-black/60 to-black/40 p-3 shadow-lg backdrop-blur">
      <div className="flex items-center justify-between">
        <div className="text-xl font-extrabold text-primary-red">Wavelox</div>
        <Navigation />
      </div>
    </header>
  )
}

