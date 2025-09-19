'use client';
import React from 'react';
import Navigation from './Navigation';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 w-full bg-black bg-opacity-90 z-40">
      <div className="container flex justify-between items-center py-4">
        <div className="text-white text-2xl font-bold">Studioform®</div>
        <Navigation />
      </div>
    </header>
  );
};

export default Header;
