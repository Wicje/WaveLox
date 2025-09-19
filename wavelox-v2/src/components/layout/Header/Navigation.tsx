'use client';
import React, { useState } from 'react';
import Link from 'next/link';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center space-x-6">
      <Link href="/" className="text-white hover:text-red-500 transition-colors">Work</Link>
      <Link href="/about" className="text-white hover:text-red-500 transition-colors">Index</Link>
      <Link href="/about" className="text-white hover:text-red-500 transition-colors">About</Link>
      <Link href="/blog" className="text-white hover:text-red-500 transition-colors">Blog</Link>
      <Link href="/contact" className="text-white hover:text-red-500 transition-colors">Contact</Link>
      <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">Menu</button>
      {isOpen && (
        <div className="absolute top-16 right-0 bg-black p-4 md:hidden">
          {/* Mobile menu items */}
        </div>
      )}
    </nav>
  );
};

export default Navigation;
