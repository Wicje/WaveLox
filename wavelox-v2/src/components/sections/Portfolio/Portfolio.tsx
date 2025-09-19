import React from 'react';
import PortfolioGrid from './PortfolioGrid';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="bg-yellow-900 py-20">
      <div className="container">
        <h2 className="text-4xl font-bold text-center mb-12 slide-in-up">Our Work</h2>
        <PortfolioGrid />
      </div>
    </section>
  );
};

export default Portfolio;
