(function () {
  'use strict';

  const sections   = document.querySelectorAll('section, header');
  const navLinks   = document.querySelectorAll('.nav-link');
  const fades      = document.querySelectorAll('.fade');
  const skillFills = document.querySelectorAll('.skill-fill');

  /* ── IntersectionObserver: fade-in ── */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  fades.forEach(el => fadeObserver.observe(el));

  /* ── IntersectionObserver: skill bars ── */
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const target = fill.dataset.width;
        setTimeout(() => { fill.style.width = target + '%'; }, 200);
        skillObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  skillFills.forEach(el => skillObserver.observe(el));

  /* ── Active nav on scroll ── */
  function updateActiveNav() {
    let current = 'home';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 250) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active',
        link.getAttribute('href') === '#' + current
      );
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

})();
