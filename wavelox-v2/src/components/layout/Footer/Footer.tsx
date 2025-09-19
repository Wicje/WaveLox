import React from 'react';
import SocialLinks from './SocialLinks';
import FooterLinks from './FooterLinks';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-white">
          <h3 className="text-xl font-bold mb-4">Let’s work together.</h3>
          <p className="mb-4">Get in touch to start your project.</p>
          <button className="text-white border border-white px-4 py-2 rounded">→</button>
        </div>
        <FooterLinks />
        <SocialLinks />
      </div>
    </footer>
  );
};

export default Footer;
