/* ─── Custom Cursor (desktop only) ────────────────────────────── */
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');

if (dot && ring && window.matchMedia('(hover: hover)').matches) {
  let mx = 0, my = 0;
  let dx = 0, dy = 0;
  let rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
  });

  const INTERACTABLES = 'a, button, [role="button"], input, textarea, select, .service-row, .case-card, .faq-card';

  document.querySelectorAll(INTERACTABLES).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });

  const LERP_DOT  = 0.85;
  const LERP_RING = 0.18;

  function tick() {
    dx += (mx - dx) * LERP_DOT;
    dy += (my - dy) * LERP_DOT;
    rx += (mx - rx) * LERP_RING;
    ry += (my - ry) * LERP_RING;

    dot.style.left  = `${dx}px`;
    dot.style.top   = `${dy}px`;
    ring.style.left = `${rx}px`;
    ring.style.top  = `${ry}px`;

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* ─── Nav: transparent → blur on scroll ──────────────────────── */
const nav = document.getElementById('nav');

if (nav) {
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* ─── Mobile menu ─────────────────────────────────────────────── */
const burger  = document.querySelector('.nav-burger');
const mobileMenu = document.getElementById('mobile-menu');
const closeBtn   = document.querySelector('.mobile-close');

if (burger && mobileMenu) {
  const open = () => {
    mobileMenu.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    mobileMenu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  burger.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);

  // Close on any link click
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}

/* ─── Scroll reveal via IntersectionObserver ─────────────────── */
const reveals = document.querySelectorAll('.reveal');

const io = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);

reveals.forEach(el => io.observe(el));
