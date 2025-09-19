/* src/lib/scroll-reveal.ts
export function initScrollReveal() {
  if (typeof window === 'undefined') return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const el = e.target as HTMLElement;
      if (e.isIntersecting) {
        // add visible class
        el.classList.add('visible');
        // if element has data-stagger - apply incremental delay
        if (el.dataset.stagger) {
          const children = Array.from(el.querySelectorAll('[data-stagger-child]')) as HTMLElement[];
          children.forEach((child, i) => {
            child.style.transitionDelay = `${Number(el.dataset.stagger) * i}s`;
            child.classList.add('visible');
          });
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => {
    observer.observe(el);
  });
}*/

