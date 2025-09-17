import React from 'react'

export default function Navigation() {
  return (
    <nav>
      <ul className="flex gap-6 items-center text-sm">
        <li><a href="#hero" className="hover:text-primary-red">Home</a></li>
        <li><a href="#gallery" className="hover:text-primary-red">Gallery</a></li>
        <li><a href="#featured" className="hover:text-primary-red">Featured</a></li>
        <li><a href="#updates" className="hover:text-primary-red">Updates</a></li>
        <li><a href="#contact" className="hover:text-primary-red">Contact</a></li>
      </ul>
    </nav>
  )
}

