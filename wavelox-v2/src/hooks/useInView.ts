import { useEffect, useState } from 'react';
import { useInView as useIntersectionInView } from 'react-intersection-observer';

export const useInView = () => {
  const { ref, inView } = useIntersectionInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (inView) {
      setIsVisible(true);
    }
  }, [inView]);

  return { ref, isVisible };
};
