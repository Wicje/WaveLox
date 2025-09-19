import React from 'react';
import Card from '@/components/ui/Card';

const Testimonials: React.FC = () => {
  const testimonials = [
    { quote: 'Amazing cinematic designs!', author: 'Warner Bros' },
    { quote: 'Elevated our brand.', author: 'Paramount' },
  ];

  return (
    <section className="py-20 bg-yellow-900">
      <div className="container">
        <h2 className="text-4xl font-bold text-center mb-12 slide-in-up">Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <Card key={i}>
              <p className="italic">"{t.quote}"</p>
              <p className="mt-4 font-bold">- {t.author}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
