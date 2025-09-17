import React from 'react'
import AnimatedSection from '../../ui/AnimatedSection/AnimatedSection'

export default function Vision() {
  return (
    <AnimatedSection className="py-20 bg-gradient-to-b from-[#070708] to-[#050505]">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <div><img src="/images/team/director.jpg" alt="director" className="rounded-xl shadow-xl" /></div>
        <div>
          <h3 className="text-3xl font-extrabold">Director's Vision</h3>
          <p className="mt-4 text-gray-300">Crafting cinematic stories with intentional design and emotional clarity in every frame.</p>
        </div>
      </div>
    </AnimatedSection>
  )
}

