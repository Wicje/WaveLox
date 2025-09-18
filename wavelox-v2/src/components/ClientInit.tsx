'use client';

// inside a client component (e.g., Header or a small client wrapper)
import { useEffect } from 'react';
import { initScrollReveal } from '../lib/scroll-reveal';

export default function ClientInit() {
  useEffect(() => {
    initScrollReveal();
  }, []);
  return null;
}

