import Hero from '@/components/sections/Hero';
import Portfolio from '@/components/sections/Portfolio';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Updates from '@/components/sections/Updates';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Portfolio />
      <About />
      <Services />
      <Updates />
      <Testimonials />
      <Contact />
    </>
  );
}
