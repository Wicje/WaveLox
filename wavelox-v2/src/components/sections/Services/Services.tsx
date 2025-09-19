import React from 'react';
import { servicesData } from '@/data/services';
import Card from '@/components/ui/Card';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-yellow-900">
      <div className="container">
        <h2 className="text-4xl font-bold text-center mb-12 slide-in-up">Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <Card key={service.id} className="text-center">
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p>{service.description}</p>
              <p className="text-red-500 font-bold mt-4">${service.price}/fixed</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
