'use client'
import Image from 'next/image'
import React from 'react'

const overlays = [
  { src: '/images/hero/overlay1.jpg', alt: 'overlay1', style: 'top-24 left-10 w-36 h-52 md:w-44 md:h-64' },
  { src: '/images/hero/overlay2.jpg', alt: 'overlay2', style: 'top-36 right-14 w-28 h-44 md:w-36 md:h-56' },
  { src: '/images/hero/overlay3.jpg', alt: 'overlay3', style: 'bottom-24 left-1/3 w-36 h-52 md:w-44 md:h-64' }
]

export default function FloatingImages() {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {overlays.map((o, i) => (
        <div key={i} className={`absolute ${o.style} rounded-xl overflow-hidden transform transition-transform duration-500 pointer-events-auto hover:scale-105 shadow-glow-white animate-fade-in`} style={{ transitionDelay: `${i * 120}ms` }}>
          <Image src={o.src} alt={o.alt} fill className="object-cover" />
        </div>
      ))}
    </div>
  )
}

