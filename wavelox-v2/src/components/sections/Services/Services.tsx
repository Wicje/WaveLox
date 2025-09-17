import React from 'react'
import { services } from '../../../data/services'
import Card from '../../ui/Card/Card'

export default function Services() {
  return (
    <section id="services" className="py-16">
      <div className="container">
        <h2 className="text-3xl font-extrabold mb-8">Our Services</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(s => (
            <Card key={s.id}>
              <div className="text-xl font-semibold mb-2">{s.title}</div>
              <p className="text-gray-300">{s.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

