import React from "react"

export default function Testimonials() {
  const testimonials = [
    {
      name: "John Doe",
      role: "Producer",
      feedback:
        "Wavelox brought our vision to life with cinematic precision. Truly world-class!",
    },
    {
      name: "Sarah Lee",
      role: "Director",
      feedback:
        "The attention to detail and immersive storytelling blew me away.",
    },
    {
      name: "Michael Chen",
      role: "Actor",
      feedback:
        "Working with Wavelox was seamless, professional, and inspiring.",
    },
  ]

  return (
    <section id="testimonials" className="section fade-in">
      <div className="container">
        <h2 className="section-title">What Clients Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card zoom-in">
              <p className="testimonial-text">“{t.feedback}”</p>
              <div className="testimonial-author">
                <strong>{t.name}</strong> — {t.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

