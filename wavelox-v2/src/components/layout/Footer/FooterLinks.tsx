import React from 'react';
import Link from 'next/link';

const FooterLinks: React.FC = () => {
  const links = [
    { href: '/', label: 'Sitemap' },
    { href: '/', label: 'Index' },
    { href: '/', label: 'Blog' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <div className="text-white">
      <h4 className="font-bold mb-4">Studio</h4>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="hover:text-red-500 transition-colors">{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinks;
