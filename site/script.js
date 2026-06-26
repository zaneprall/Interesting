const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const tabs = [...document.querySelectorAll('.tab-link')];
const sections = tabs.map((tab) => document.querySelector(tab.getAttribute('href')));

document.querySelector('#year').textContent = new Date().getFullYear();

toggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    navLinks.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      tabs.forEach((tab) => {
        tab.classList.toggle('active', tab.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 },
);

sections.forEach((section) => observer.observe(section));
