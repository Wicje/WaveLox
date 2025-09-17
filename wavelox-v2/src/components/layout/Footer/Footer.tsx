import SocialLinks from './SocialLinks'
import FooterLinks from './FooterLinks'
import React from 'react'

export default function Footer() {
  return (
    <footer className="footer-hero">
      <div className="container footer-inner grid grid-cols-3 gap-6 items-center">
        <div className="footer-socials">
          <SocialLinks />
        </div>
        <div className="col-span-2 text-center">
          <h1 className="footer-brand">Wavelox</h1>
          <div className="footer-sub">Cinematic production & directing — craft that moves audiences</div>
          <FooterLinks />
        </div>
      </div>
    </footer>
  )
}

