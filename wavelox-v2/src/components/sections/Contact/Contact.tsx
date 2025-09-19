'use client';
import React, { useState } from 'react';
import ContactButtons from './ContactButtons';
import Button from '@/components/ui/Button/Button';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for backend integration (e.g., Supabase)
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="container">
        <h2 className="text-4xl font-bold text-center mb-12 slide-in-up">Get In Touch</h2>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-3 bg-yellow-900 rounded"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full p-3 bg-yellow-900 rounded"
            required
          />
          <textarea
            placeholder="Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full p-3 bg-yellow-900 rounded h-32"
            required
          />
          <Button type="submit">Send Message</Button>
        </form>
        <ContactButtons />
      </div>
    </section>
  );
};

export default Contact;
