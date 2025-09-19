import React from 'react';
import OptimizedImage from '@/components/ui/Image/OptimizedImage';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-black">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="slide-in-left">
          <h2 className="text-4xl font-bold mb-6">About Studioform</h2>
          <p className="text-lg">We specialize in cinematic branding and web design for enterprise clients like Warner Bros and Paramount.</p>
        </div>
        <OptimizedImage src="/images/team/team-placeholder.jpg" alt="Team" width={500} height={400} className="slide-in-right" />
      </div>
    </section>
  );
};

export default About;
