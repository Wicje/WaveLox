import React from 'react';
import { updatesData } from '@/data/updates';
import Card from '@/components/ui/Card';
import OptimizedImage from '@/components/ui/Image/OptimizedImage';

const Updates: React.FC = () => {
  return (
    <section className="py-20 bg-black">
      <div className="container">
        <h2 className="text-4xl font-bold text-center mb-12 slide-in-up">Recent Updates</h2>
        <div className="updates-grid">
          {updatesData.map((update) => (
            <Card key={update.id}>
              <OptimizedImage src={update.image} alt={update.title} width={200} height={150} />
              <h3 className="text-xl font-bold mt-2">{update.title}</h3>
              {update.countdown && <div className="countdown mt-2">{update.countdown}</div>}
              {update.trailer && <video src={update.trailer} controls className="w-full mt-2 rounded" />}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Updates;
