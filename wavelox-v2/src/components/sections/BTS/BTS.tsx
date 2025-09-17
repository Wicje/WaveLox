import React from 'react'

export default function BTS() {
  return (
    <section id="bts" className="py-16">
      <div className="container">
        <h2 className="text-3xl font-extrabold mb-6">Behind The Scenes</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <img src="/images/bts/bts1.jpg" alt="bts1" className="rounded-lg object-cover h-48 w-full" />
          <img src="/images/bts/bts2.jpg" alt="bts2" className="rounded-lg object-cover h-48 w-full" />
          <img src="/images/bts/bts3.jpg" alt="bts3" className="rounded-lg object-cover h-48 w-full" />
        </div>
      </div>
    </section>
  )
}

