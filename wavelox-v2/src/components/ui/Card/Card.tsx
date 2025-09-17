import React from 'react'

export default function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-xl bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] p-6 shadow-lg border border-white/6">{children}</div>
}

