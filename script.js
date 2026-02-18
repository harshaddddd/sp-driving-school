// ==============================================
//  SP DRIVING SCHOOL — script.js
//  Scroll animations, FAQ, Navbar effects
// ==============================================

// ── NAVBAR: Add shadow on scroll ──────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── SCROLL-TRIGGERED FADE-IN ──────────────────
const fadeEls = document.querySelectorAll('.fade-in, .fade-in-delay');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger sibling cards/grid items
      const siblings = Array.from(entry.target.parentElement.children);
      const index = siblings.indexOf(entry.target);
      const delay = index * 80; // ms stagger per sibling

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

fadeEls.forEach(el => observer.observe(el));

// ── FAQ ACCORDION ─────────────────────────────
function toggleFaq(item) {
  const isOpen = item.classList.contains('open');
  // Close all
  document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
  // Open clicked (if it was closed)
  if (!isOpen) item.classList.add('open');
}

// ── SMOOTH SCROLL for nav links ───────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 130; // account for fixed nav + trust bar
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── COUNTER ANIMATION for stats ───────────────
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const duration = 1500;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}

// Trigger counters when stats strip is visible
const statsStrip = document.querySelector('.stats-strip');
let countersStarted = false;
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !countersStarted) {
    countersStarted = true;
    const statBigs = document.querySelectorAll('.stat-big');
    // Animate only numeric-starting values
    statBigs.forEach(el => {
      const text = el.textContent;
      if (text.startsWith('350')) animateCounter(el, 350, '+');
      else if (text.startsWith('4.9')) {
        // Don't animate rating — keep it static
      } else if (text.startsWith('100')) animateCounter(el, 100, '%');
    });
  }
}, { threshold: 0.5 });

if (statsStrip) statsObserver.observe(statsStrip);

// ── PAGE LOAD: Trigger hero animations ────────
window.addEventListener('DOMContentLoaded', () => {
  // Fire hero elements immediately
  setTimeout(() => {
    document.querySelectorAll('.hero .fade-in, .hero .fade-in-delay').forEach(el => {
      el.classList.add('visible');
    });
  }, 150);
});