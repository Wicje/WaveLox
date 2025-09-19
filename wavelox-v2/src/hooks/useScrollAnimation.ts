import { useEffect, useRef } from 'react';
import { useInView } from './useInView';

export const useScrollAnimation = (animationClass: string) => {
  const ref = useRef<HTMLElement>(null);
  const { isVisible } = useInView();

  useEffect(() => {
    if (isVisible && ref.current) {
      ref.current.classList.add(animationClass);
    }
  }, [isVisible, animationClass]);

  return ref;
};
