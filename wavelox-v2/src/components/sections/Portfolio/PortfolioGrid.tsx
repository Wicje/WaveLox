import React from 'react';
import { portfolioData } from '@/data/portfolio';
import PortfolioItem from './PortfolioItem';

const PortfolioGrid: React.FC = () => {
  return (
    <div className="portfolio-grid">
      {portfolioData.map((item) => (
        <PortfolioItem key={item.id} {...item} />
      ))}
    </div>
  );
};

export default PortfolioGrid;
