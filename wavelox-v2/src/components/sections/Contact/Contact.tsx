import React from 'react'
import Button from '../../ui/Button/Button'

export default function Contact() {
  const whatsapp = 'https://wa.me/2349135536900'
  const email = 'mailto:contact@wavelox.com'
  const cal = 'https://cal.com/'

  return (
    <section id="contact" className="py-16 bg-[#050505]">
      <div className="container text-center">
        <h2 className="text-3xl font-extrabold mb-4">Get In Touch</h2>
        <p className="text-gray-300 mb-6">Chat with us on WhatsApp, schedule a call, or email.</p>
        <div className="flex justify-center gap-4">
          <Button href={whatsapp}>Chat on WhatsApp</Button>
          <Button href={cal} variant="secondary">Book via Cal.com</Button>
          <Button href={email}>Email Us</Button>
        </div>
      </div>
    </section>
  )
}

