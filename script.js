const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const iconOpen = document.getElementById('iconOpen');
const iconClose = document.getElementById('iconClose');
const darkToggle = document.getElementById('darkToggle');
const navbar = document.getElementById('navbar');
const form = document.getElementById('contactForm');

menuBtn?.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  iconOpen.classList.toggle('hidden');
  iconClose.classList.toggle('hidden');
});

let isDark = false;
darkToggle?.addEventListener('click', () => {
  isDark = !isDark;

  document.body.classList.toggle('bg-gray-900', isDark);
  document.body.classList.toggle('text-gray-100', isDark);

  navbar.classList.toggle('bg-gray-800', isDark);
  navbar.classList.toggle('text-gray-100', isDark);

  document.querySelectorAll('.bg-white').forEach((el) => {
    el.classList.toggle('bg-gray-800', isDark);
    el.classList.toggle('text-gray-100', isDark);
  });

  document.querySelectorAll('.text-gray-600, .text-gray-500, .text-gray-400').forEach((el) => {
    el.classList.toggle('text-gray-300', isDark);
  });

  darkToggle.textContent = isDark ? '☀ Light Mode' : '🌙 Dark Mode';
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('shadow-lg');
  } else {
    navbar.classList.remove('shadow-lg');
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('opacity-100', 'translate-y-0');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('section').forEach((section) => {
  section.classList.add('opacity-0', 'translate-y-6', 'transition', 'duration-700');
  observer.observe(section);
});

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    alert('Harap isi semua field!');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Email tidak valid!');
    return;
  }

  alert('Pesan kamu berhasil dikirim! Terima kasih, ' + name + '.');
  form.reset();
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      mobileMenu.classList.add('hidden');
      iconOpen.classList.remove('hidden');
      iconClose.classList.add('hidden');
    }
  });
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
