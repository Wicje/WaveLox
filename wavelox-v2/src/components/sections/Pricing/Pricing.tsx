import React from 'react'
import Card from '../../ui/Card/Card'

export default function Pricing() {
  return (
    <section id="pricing" className="py-20">
      <div className="container">
        <h2 className="text-3xl font-extrabold mb-8">Packages & Pricing</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <div className="text-xs text-primary-red font-bold">Starter</div>
            <h4 className="text-xl font-semibold mt-2">$499</h4>
            <ul className="mt-4 text-gray-300 space-y-2"><li>1-hour shoot</li><li>8 retouched photos</li></ul>
          </Card>
          <Card>
            <div className="text-xs text-primary-red font-bold">Premium</div>
            <h4 className="text-xl font-semibold mt-2">$999</h4>
            <ul className="mt-4 text-gray-300 space-y-2"><li>3-hour shoot</li><li>24 retouched photos</li></ul>
          </Card>
          <Card>
            <div className="text-xs text-primary-red font-bold">Elite</div>
            <h4 className="text-xl font-semibold mt-2">$1999</h4>
            <ul className="mt-4 text-gray-300 space-y-2"><li>Full-day shoot</li><li>Unlimited selects</li></ul>
          </Card>
        </div>
      </div>
    </section>
  )
}

