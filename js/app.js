/* ═══════════════════════════════════════════
   AMJ Dance & Fitness Studio — app.js
   Single file: nav, reveal, counters, forms
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── NAV SCROLL ──────────────────────── */
  const nav = document.getElementById('site-nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── MOBILE MENU ─────────────────────── */
  const toggle = document.getElementById('nav-toggle');
  const menu   = document.getElementById('nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('nav-open', open);
    });
    menu.querySelectorAll('.nav-link, .btn').forEach(el => {
      el.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      });
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
        toggle.focus();
      }
    });
  }

  /* ── ACTIVE NAV LINK ─────────────────── */
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    const href = a.getAttribute('href') || '';
    const match = href === page || (page === '' && href === 'index.html');
    a.classList.toggle('active', match);
  });

  /* ── SCROLL REVEAL ───────────────────── */
  if ('IntersectionObserver' in window) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          ro.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });
    document.querySelectorAll('[data-reveal]').forEach(el => ro.observe(el));
  } else {
    document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('in-view'));
  }

  /* ── COUNTER ANIMATION ───────────────── */
  function runCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    if (isNaN(target)) return;
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased   = 1 - Math.pow(1 - elapsed, 3);
      el.textContent = Math.round(eased * target);
      if (elapsed < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.counter[data-target]').forEach(runCounter);
          co.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('.stats-banner, .stats-inner').forEach(s => co.observe(s));
  }

  /* ── CONTACT FORM VALIDATION ─────────── */
  const form = document.getElementById('contact-form');
  if (form) {
    const rules = {
      name:    { required: true, minLen: 2, label: 'Name' },
      phone:   { required: true, pattern: /^[6-9]\d{9}$/, label: 'Phone' },
      email:   { required: false, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, label: 'Email' },
      interest:{ required: true, label: 'Interest' },
      message: { required: true, minLen: 10, label: 'Message' },
    };

    function validateField(name, value) {
      const r = rules[name]; if (!r) return null;
      if (r.required && !value.trim()) return `${r.label} is required.`;
      if (value && r.minLen && value.trim().length < r.minLen) return `${r.label} must be at least ${r.minLen} characters.`;
      if (value && r.pattern && !r.pattern.test(value.replace(/[\s\-()]/g, ''))) return `Enter a valid ${r.label.toLowerCase()}.`;
      return null;
    }

    function showError(input, msg) {
      input.classList.add('has-error');
      let err = input.parentElement.querySelector('.field-error');
      if (!err) { err = document.createElement('span'); err.className = 'field-error'; input.parentElement.appendChild(err); }
      err.textContent = msg;
    }
    function clearError(input) {
      input.classList.remove('has-error');
      const err = input.parentElement.querySelector('.field-error');
      if (err) err.remove();
    }

    form.querySelectorAll('input, textarea, select').forEach(input => {
      input.addEventListener('blur', () => {
        const msg = validateField(input.name, input.value);
        if (msg) showError(input, msg); else clearError(input);
      });
      input.addEventListener('input', () => { if (input.classList.contains('has-error')) { const msg = validateField(input.name, input.value); if (!msg) clearError(input); } });
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('input, textarea, select').forEach(input => {
        const msg = validateField(input.name, input.value);
        if (msg) { showError(input, msg); valid = false; } else clearError(input);
      });
      if (!valid) return;

      const btn = form.querySelector('button[type="submit"]');
      const orig = btn.textContent;
      btn.disabled = true; btn.textContent = 'Sending…';

      /* Static deployment: redirect to WhatsApp with form data */
      const data = Object.fromEntries(new FormData(form));
      const msg = `Hi AMJ Dance & Fitness Studio,%0A%0AName: ${encodeURIComponent(data.name || '')}%0APhone: ${encodeURIComponent(data.phone || '')}%0AInterested In: ${encodeURIComponent(data.interest || '')}%0A%0A${encodeURIComponent(data.message || '')}`;
      setTimeout(() => {
        window.open(`https://wa.me/919356427462?text=${msg}`, '_blank');
        form.reset();
        btn.disabled = false; btn.textContent = orig;
        showToast('Message sent! We will contact you soon.');
      }, 800);
    });
  }

  /* ── GALLERY FILTERS ─────────────────── */
  const filterBar = document.querySelector('.gallery-filter-bar');
  if (filterBar) {
    filterBar.addEventListener('click', e => {
      const btn = e.target.closest('.gf-btn'); if (!btn) return;
      filterBar.querySelectorAll('.gf-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.gallery-item').forEach(item => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.style.display = show ? 'block' : 'none';
        if (show) setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 10);
      });
    });
  }

  /* ── LIGHTBOX ────────────────────────── */
  const lb = document.getElementById('lightbox');
  if (lb) {
    const lbImg   = lb.querySelector('img');
    const lbClose = lb.querySelector('.lb-close');
    const lbPrev  = lb.querySelector('.lb-prev');
    const lbNext  = lb.querySelector('.lb-next');
    let images = [], cur = 0;

    document.querySelectorAll('.gallery-item').forEach((item, i) => {
      const img = item.querySelector('img');
      if (img) {
        images.push({ src: img.src, alt: img.alt });
        item.addEventListener('click', () => { cur = i; open(); });
      }
    });

    function open()  { lbImg.src = images[cur]?.src || ''; lbImg.alt = images[cur]?.alt || ''; lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close() { lb.classList.remove('open'); document.body.style.overflow = ''; }
    function prev()  { cur = (cur - 1 + images.length) % images.length; lbImg.src = images[cur].src; }
    function next()  { cur = (cur + 1) % images.length; lbImg.src = images[cur].src; }

    lbClose?.addEventListener('click', close);
    lbPrev?.addEventListener('click',  prev);
    lbNext?.addEventListener('click',  next);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape')     close();
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'ArrowRight') next();
    });
  }

  /* ── TOAST NOTIFICATION ──────────────── */
  function showToast(msg) {
    const t = document.createElement('div');
    t.textContent = msg;
    Object.assign(t.style, {
      position:'fixed', bottom:'2rem', left:'50%', transform:'translateX(-50%) translateY(20px)',
      background:'#1c1c1c', border:'1px solid rgba(232,96,44,.35)', color:'#fff',
      padding:'.875rem 1.5rem', borderRadius:'100px', fontSize:'.875rem',
      boxShadow:'0 8px 32px rgba(0,0,0,.5)', zIndex:'9999',
      transition:'all .4s ease', opacity:'0',
    });
    document.body.appendChild(t);
    requestAnimationFrame(() => { t.style.opacity = '1'; t.style.transform = 'translateX(-50%) translateY(0)'; });
    setTimeout(() => {
      t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(() => t.remove(), 400);
    }, 4000);
  }

})();
