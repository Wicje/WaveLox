import React from 'react'

export default function Contact() {
  return (
    <section id="contact" className="contact container slide-in-up">
      <h2 className="section-title">Get in Touch</h2>
      <div className="contact-buttons">
        <a href="https://wa.me/1234567890" className="contact-btn zoom-in">
          <img src="/icons/contact/whatsapp.svg" alt="WhatsApp" />
          WhatsApp
        </a>
        <a href="mailto:info@wavelox.com" className="contact-btn zoom-in">
          <img src="/icons/contact/email.svg" alt="Email" />
          Email
        </a>
        <a href="tel:+1234567890" className="contact-btn zoom-in">
          <img src="/icons/contact/phone.svg" alt="Phone" />
          Call
        </a>
      </div>
    </section>
  )
}

