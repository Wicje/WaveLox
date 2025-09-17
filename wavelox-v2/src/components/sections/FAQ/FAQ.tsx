'use client'
import React from 'react'

const FAQItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="bg-[#0f0f0f] p-4 rounded-lg my-2">
      <button className="w-full flex justify-between items-center" onClick={() => setOpen(v => !v)}>
        <span className="font-semibold">{q}</span>
        <span>{open ? '-' : '+'}</span>
      </button>
      {open && <p className="mt-3 text-gray-300">{a}</p>}
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-16">
      <div className="container max-w-3xl mx-auto">
        <h2 className="text-3xl font-extrabold mb-6">FAQ</h2>
        <FAQItem q="Do you work internationally?" a="Yes — we travel for productions worldwide." />
        <FAQItem q="How long does a project take?" a="Small promos: 1-2 weeks. Features: months depending on scope." />
      </div>
    </section>
  )
}

