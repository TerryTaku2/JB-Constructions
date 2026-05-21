/* JB Constructions — main JavaScript */

// ─── Mobile menu toggle ───
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px, 6px)' : '';
    spans[1].style.opacity = navLinks.classList.contains('open') ? '0' : '1';
    spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px, -6px)' : '';
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
    }
  });
}

// ─── Scroll-triggered fade-in ───
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings inside the same grid
      const siblings = entry.target.parentElement.querySelectorAll('.fade-in:not(.visible)');
      siblings.forEach((el, idx) => {
        setTimeout(() => el.classList.add('visible'), idx * 80);
      });
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => observer.observe(el));

// ─── Navbar shrink on scroll ───
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.style.padding = '0 24px';
      navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4)';
    } else {
      navbar.style.padding = '';
      navbar.style.boxShadow = '';
    }
  });
}

// ─── Quote form — collect & validate ───
function getFormData() {
  const f = document.getElementById('quoteForm');
  if (!f) return null;
  return {
    name:     f.querySelector('[name="name"]').value.trim(),
    phone:    f.querySelector('[name="phone"]').value.trim(),
    email:    f.querySelector('[name="email"]') ? f.querySelector('[name="email"]').value.trim() : '',
    service:  f.querySelector('[name="service"]').value,
    location: f.querySelector('[name="location"]') ? f.querySelector('[name="location"]').value.trim() : '',
    budget:   f.querySelector('[name="budget"]') ? f.querySelector('[name="budget"]').value : '',
    details:  f.querySelector('[name="details"]').value.trim(),
  };
}

function validateForm() {
  const d = getFormData();
  if (!d) return false;
  if (!d.name || !d.phone || !d.service || !d.details) {
    alert('Please fill in all required fields:\n• Full Name\n• Phone Number\n• Service Required\n• Project Details');
    return false;
  }
  return true;
}

function showSuccess() {
  const el = document.getElementById('formSuccess');
  if (!el) return;
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 7000);
}

// Send via Email — opens the user's mail app with all details pre-filled
function sendViaEmail() {
  if (!validateForm()) return;
  const d = getFormData();

  const subject = `Quote Request — ${d.service} | ${d.name}`;
  const body =
    `QUOTE REQUEST — JB CONSTRUCTIONS WEBSITE\n` +
    `==========================================\n\n` +
    `Name:              ${d.name}\n` +
    `Phone:             ${d.phone}\n` +
    `Email:             ${d.email || 'Not provided'}\n` +
    `Service Required:  ${d.service}\n` +
    `Project Location:  ${d.location || 'Not provided'}\n` +
    `Approximate Budget:${d.budget || 'Not specified'}\n\n` +
    `PROJECT DETAILS:\n` +
    `${d.details}\n\n` +
    `--\nSent from JB Constructions website`;

  window.location.href =
    `mailto:jabubervan@gmail.com` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  showSuccess();
}

// Send via WhatsApp — opens WhatsApp with all details pre-filled
function sendViaWhatsApp() {
  if (!validateForm()) return;
  const d = getFormData();

  const message =
    `*QUOTE REQUEST — JB CONSTRUCTIONS*\n\n` +
    `*Name:* ${d.name}\n` +
    `*Phone:* ${d.phone}\n` +
    (d.email ? `*Email:* ${d.email}\n` : '') +
    `*Service Required:* ${d.service}\n` +
    (d.location ? `*Project Location:* ${d.location}\n` : '') +
    (d.budget ? `*Approximate Budget:* ${d.budget}\n` : '') +
    `\n*Project Details:*\n${d.details}`;

  window.open(
    `https://wa.me/263782125384?text=${encodeURIComponent(message)}`,
    '_blank'
  );

  showSuccess();
}

// ─── Smooth anchor scrolling ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── Counter animation for stats ───
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current + suffix;
    if (current >= target) clearInterval(timer);
  }, 25);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-number');
      nums.forEach(num => {
        const text = num.textContent.trim();
        const match = text.match(/^(\d+)(.*)$/);
        if (match) animateCounter(num, parseInt(match[1]), match[2]);
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.hero-stats, .faq ~ section').forEach(el => statObserver.observe(el));
