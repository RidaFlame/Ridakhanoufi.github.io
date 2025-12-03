document.addEventListener('DOMContentLoaded', function() {
  const animatedEls = document.querySelectorAll('.hero, .projects, .skills, .card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  animatedEls.forEach(el => observer.observe(el));
});
