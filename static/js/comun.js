/* ── HAMBURGER MENU ────────────────────────────────── */
  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobileMenu');
  ham.addEventListener('click', () => {
    ham.classList.toggle('active');
    mob.classList.toggle('open');
  });
  function closeMobile() {
    ham.classList.remove('active');
    mob.classList.remove('open');
  }

    mob.addEventListener('click', e => { if (e.target.closest('a')) closeMobile(); });

/* ── SCROLL: REVEAL + SCROLL-TOP + NAV ─────────────── */
  const scrollTopBtn = document.getElementById('scroll-top');
  const revealEls    = document.querySelectorAll('.reveal');

  function onScroll() {
    // Scroll top button
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);

    // Reveal on scroll
    revealEls.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 80) el.classList.add('visible');
    });
  }

  window.addEventListener('scroll', onScroll);
  onScroll(); // Run once on load

    document.getElementById('scroll-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
