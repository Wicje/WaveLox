import React from 'react';
import OptimizedImage from '@/components/ui/Image/OptimizedImage';
import { PortfolioItemType } from '@/types/portfolio';

interface PortfolioItemProps extends PortfolioItemType {}

const PortfolioItem: React.FC<PortfolioItemProps> = ({ title, description, image }) => {
  return (
    <div className="group cursor-pointer">
      <OptimizedImage src={image} alt={title} width={400} height={300} />
      <h3 className="text-xl font-bold mt-4">{title}</h3>
      <p className="text-yellow-200">{description}</p>
    </div>
  );
};

export default PortfolioItem;
