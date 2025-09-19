'use client';
import React from 'react';
import OptimizedImage from '@/components/ui/Image/OptimizedImage';
import Button from '@/components/ui/Button/Button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Hero: React.FC = () => {
  const titleRef = useScrollAnimation('slide-in-up');
  const buttonRef = useScrollAnimation('fade-in');

  return (
    <section className="hero relative overflow-hidden">
      <div className="container relative z-10">
        <h1 ref={titleRef} className="text-5xl md:text-7xl font-bold mb-8 fade-in">
          Studioform
        </h1>
        <p className="text-xl mb-8 opacity-90">Crafting Cinematic Experiences for Enterprise Brands</p>
        <Button ref={buttonRef} className="text-2xl px-8 py-4">Create Now</Button>
      </div>
      <div className="overlay-images">
        <OptimizedImage src="/images/hero/overlay1-movie-still1.jpg" alt="Movie Still 1" width={150} height={200} className="overlay-image zoom-in" />
        <OptimizedImage src="/images/hero/overlay2-movie-still2.jpg" alt="Movie Still 2" width={150} height={200} className="overlay-image zoom-in" />
        <OptimizedImage src="/images/hero/overlay3-movie-still3.jpg" alt="Movie Still 3" width={150} height={200} className="overlay-image zoom-in" />
      </div>
    </section>
  );
};

export default Hero;
