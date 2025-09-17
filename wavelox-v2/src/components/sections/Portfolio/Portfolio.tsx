import React from 'react'
import { portfolio } from '../../../data/portfolio'

export default function Portfolio() {
  return (
    <section id="gallery" className="py-16 bg-[#050505]">
      <div className="container">
        <h2 className="text-3xl font-extrabold mb-6">Portfolio</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolio.map(p => (
            <div key={p.id} className="rounded-lg overflow-hidden hover:scale-105 transform transition">
              <img src={p.poster} alt={p.title} className="w-full h-56 object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

