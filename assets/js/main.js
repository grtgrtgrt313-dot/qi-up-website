// ===== LANGUAGE TOGGLE =====
let currentLang = 'zh';

function setLanguage(lang) {
  currentLang = lang;
  const toggle = document.getElementById('langToggle');
  toggle.textContent = lang === 'zh' ? 'EN' : '中文';

  // Toggle logo
  const logoEn = document.querySelector('.logo-en');
  const logoCn = document.querySelector('.logo-cn');
  if (lang === 'zh') {
    logoEn.classList.remove('hidden');
    logoCn.classList.add('hidden');
  } else {
    logoEn.classList.add('hidden');
    logoCn.classList.remove('hidden');
  }

  // Update all bilingual elements
  document.querySelectorAll('[data-zh][data-en]').forEach(el => {
    el.textContent = lang === 'zh' ? el.getAttribute('data-zh') : el.getAttribute('data-en');
  });

  // Update html lang
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
}

document.getElementById('langToggle').addEventListener('click', () => {
  setLanguage(currentLang === 'zh' ? 'en' : 'zh');
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.biz-card, .team-card, .social-card, .about-block, .pillar').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
