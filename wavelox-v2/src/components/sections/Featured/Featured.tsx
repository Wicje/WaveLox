import React from 'react'
import { portfolio } from '../../../data/portfolio'
import AnimatedSection from '../../ui/AnimatedSection/AnimatedSection'

export default function Featured() {
  const featured = portfolio.slice(0, 3)
  return (
    <AnimatedSection className="py-16" >
      <div className="container">
        <h2 id="featured" className="text-3xl font-extrabold mb-6">Featured Work</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {featured.map(item => (
            <div key={item.id} className="relative rounded-xl overflow-hidden">
              <img src={item.poster} alt={item.title} className="w-full h-64 object-cover" />
              <div className="p-4 bg-gradient-to-t from-black/70 to-transparent absolute bottom-0 w-full">
                <div className="text-lg font-bold">{item.title}</div>
                <div className="text-sm text-gray-300">{item.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

