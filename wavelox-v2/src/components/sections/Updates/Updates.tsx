import React from 'react'
import { updates } from '../../../data/updates'

export default function Updates() {
  return (
    <section id="updates" className="py-12 bg-[#060606]">
      <div className="container">
        <h2 className="text-3xl font-extrabold mb-6">Updates & Trailers</h2>
        <div className="space-y-4">
          {updates.map(u => (
            <div key={u.id} className="p-4 rounded-lg bg-gradient-to-r from-black/50 to-black/30">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold">{u.title}</div>
                  <div className="text-sm text-gray-400">{u.type} • {u.date}</div>
                </div>
                <a className="text-primary-red font-bold" href={u.link}>Watch</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

