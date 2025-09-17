import React from 'react'

export default function Collaboration() {
  return (
    <section className="py-12 bg-[#070708]" id="collaboration">
      <div className="container text-center">
        <h3 className="text-2xl font-extrabold mb-6">Client Collaboration</h3>
        <div className="flex items-center justify-center gap-8 flex-wrap">
          <img src="/images/logos/logo1.png" alt="logo1" className="h-12 opacity-80" />
          <img src="/images/logos/logo2.png" alt="logo2" className="h-12 opacity-80" />
          <img src="/images/logos/logo3.png" alt="logo3" className="h-12 opacity-80" />
        </div>
        <blockquote className="mt-6 text-gray-300 italic">“Working with Wavelox felt like stepping inside the film before it was finished.”</blockquote>
      </div>
    </section>
  )
}

