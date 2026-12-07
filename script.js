'use strict';
// Tandai bahwa JS aktif: animasi reveal hanya berlaku kalau script benar-benar jalan.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  [initMobileMenu, initScrollAnimations, initSmoothScrolling, initCounters,
   initCertificateModal, initFormHandling, setCurrentYear].forEach(function (fn) {
    try { fn(); } catch (err) { console.error(fn.name + ' failed:', err); }
  });
});

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIcon = document.getElementById('menuIcon');
  if (!menuBtn || !mobileMenu || !menuIcon) return;

  const ICON_OPEN = '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';
  const ICON_CLOSE = '<path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>';

  function setOpen(open) {
    mobileMenu.classList.toggle('hidden', !open);
    menuIcon.innerHTML = open ? ICON_CLOSE : ICON_OPEN;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  }

  menuBtn.addEventListener('click', function () {
    setOpen(mobileMenu.classList.contains('hidden'));
  });
  mobileMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  document.addEventListener('click', function (e) {
    // isConnected: ikon menu diganti saat diklik, jadi target bisa sudah terlepas dari DOM
    if (e.target.isConnected && !e.target.closest('header')) setOpen(false);
  });
  // Tutup menu saat layar kembali ke ukuran desktop (breakpoint lg Tailwind = 1024px)
  const mq = window.matchMedia('(min-width: 1024px)');
  const onMq = function (m) { if (m.matches) setOpen(false); };
  mq.addEventListener ? mq.addEventListener('change', onMq) : mq.addListener(onMq);
}

/* ---------- Scroll reveal ---------- */
function initScrollAnimations() {
  const els = document.querySelectorAll('.section-fade, .certificate-card');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { observer.observe(el); });

  // Delay bertingkat per kolom (maks 3), bukan per urutan kartu,
  // supaya kartu di bawah tidak menunggu lama untuk muncul.
  document.querySelectorAll('.certificate-card').forEach(function (card, i) {
    card.style.transitionDelay = ((i % 3) * 0.1) + 's';
  });
}

/* ---------- Smooth scroll + active nav ---------- */
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') { e.preventDefault(); return; }
      let target = null;
      try { target = document.querySelector(id); } catch (_) { return; }
      if (!target) return;
      e.preventDefault();
      const header = document.querySelector('header');
      const offset = (header ? header.offsetHeight : 0) + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      history.replaceState(null, '', id);
      updateActiveNavLink(id);
    });
  });
  window.addEventListener('scroll', throttle(updateActiveNavOnScroll, 100), { passive: true });
}

function updateActiveNavLink(id) {
  document.querySelectorAll('.navlink').forEach(function (a) {
    const on = a.getAttribute('href') === id;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
}

function updateActiveNavOnScroll() {
  const header = document.querySelector('header');
  const y = window.scrollY + (header ? header.offsetHeight : 0) + 40;
  let current = '';
  document.querySelectorAll('main section[id]').forEach(function (s) {
    if (s.offsetTop <= y) current = '#' + s.id;
  });
  if (current) updateActiveNavLink(current);
}

/* ---------- Counter ---------- */
function initCounters() {
  const counters = document.querySelectorAll('#projCount');
  if (!counters.length || !('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { animateCounter(entry.target); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  counters.forEach(function (c) { obs.observe(c); });
}

function animateCounter(el) {
  const target = parseInt(el.textContent, 10);
  if (!Number.isFinite(target) || target <= 0) return;
  let current = 0;
  const step = target / 30;
  const timer = setInterval(function () {
    current += step;
    if (current >= target) { el.textContent = target; clearInterval(timer); }
    else el.textContent = Math.floor(current);
  }, 40);
}

/* ---------- Certificate modal ---------- */
function initCertificateModal() {
  const modal = document.getElementById('certificateModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  if (!modal || !modalImage || !modalTitle) return;
  const closeBtns = [document.getElementById('closeModal'), document.getElementById('closeModalBtn')].filter(Boolean);
  let lastFocus = null;

  function open(card) {
    const img = card.querySelector('.certificate-image');
    const title = card.querySelector('h3');
    if (!img) return;
    lastFocus = document.activeElement;
    modalImage.src = img.currentSrc || img.src;
    modalImage.alt = img.alt;
    modalTitle.textContent = title ? title.textContent.trim() : 'Certificate Preview';
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';            // kunci scroll halaman di belakang modal
    requestAnimationFrame(function () { modal.style.opacity = '1'; });
    (closeBtns[0] || modal).focus();
  }

  function close() {
    if (modal.classList.contains('hidden')) return;
    modal.style.opacity = '0';
    document.body.style.overflow = '';
    setTimeout(function () { modal.classList.add('hidden'); modalImage.src = ''; }, 300);
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll('.certificate-card').forEach(function (card) {
    card.addEventListener('click', function (e) {
      // Link verify dibiarkan jalan normal (buka tab baru)
      if (e.target.closest('a')) return;
      e.preventDefault();
      open(card);
    });
  });
  closeBtns.forEach(function (b) { b.addEventListener('click', close); });
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
}

/* ---------- Form (hanya aktif kalau form ada di halaman) ---------- */
function initFormHandling() {
  const form = document.querySelector('#contact form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    const fields = form.querySelectorAll('input[required], textarea[required]');
    let ok = true;
    fields.forEach(function (f) { if (!validateInput(f)) ok = false; });
    if (!ok) { e.preventDefault(); showNotification('Lengkapi data yang wajib diisi.', 'error'); }
    // Jika valid, biarkan browser menjalankan action form (mailto: / layanan form).
    // GitHub Pages tidak punya backend, jadi tidak ada notifikasi "berhasil terkirim" palsu.
  });
}

function validateInput(input) {
  const v = input.value.trim();
  const valid = v !== '' && (input.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  input.style.borderColor = valid ? '' : '#ef4444';
  return valid;
}

function showNotification(message, type) {
  const n = document.createElement('div');
  const color = type === 'error' ? 'bg-red-500' : type === 'success' ? 'bg-green-500' : 'bg-sky-600';
  n.className = 'fixed bottom-4 right-4 left-4 sm:left-auto z-[60] rounded-xl px-4 py-3 text-white shadow-lg transition-opacity duration-300 ' + color;
  n.setAttribute('role', 'status');
  n.textContent = message;
  document.body.appendChild(n);
  setTimeout(function () { n.style.opacity = '0'; setTimeout(function () { n.remove(); }, 300); }, 3000);
}

/* ---------- Utils ---------- */
function throttle(fn, limit) {
  let wait = false;
  return function () {
    if (wait) return;
    fn.apply(this, arguments);
    wait = true;
    setTimeout(function () { wait = false; }, limit);
  };
}

function setCurrentYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}
