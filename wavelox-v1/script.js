// script.js
document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for reveals
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 200); // Staggered
      }
    });
  }, { threshold: 0.1 });

  // Observe gallery items
  document.querySelectorAll('.gallery-item').forEach(item => observer.observe(item));

  // Observe pricing cards
  document.querySelectorAll('.pricing-card').forEach(card => observer.observe(card));

  // FAQ toggle
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      item.classList.toggle('open');
    });
  });

  // Parallax scroll for hero and gallery
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    document.querySelectorAll('.hero-background, .gallery-item').forEach(el => {
      el.style.transform = `translateY(${scrollY * 0.5}px)`; // Simple parallax
    });
  });

  // Hero animations (already CSS, but can add JS if needed)

  // Pricing reveal after gallery (but since separate pages, not needed across pages)
});
