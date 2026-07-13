document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Loader ---------- */
  const loader = document.getElementById('loader');
  const MIN_LOADER_TIME = 1400;
  const startTime = Date.now();

  if (loader) {
    function hideLoader() {
      const elapsed = Date.now() - startTime;
      const wait = Math.max(MIN_LOADER_TIME - elapsed, 0);
      setTimeout(() => {
        loader.classList.add('loaded');
        document.body.style.overflow = '';
      }, wait);
    }

    document.body.style.overflow = 'hidden';
    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
    }
  }

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Scroll progress bar ---------- */
  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) {
    const updateProgress = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      progressBar.style.width = pct + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  /* ---------- Mouse parallax + tilt (pointer devices only) ---------- */
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (supportsHover) {
    const heroSection = document.querySelector('.hero');
    const heroBg = heroSection ? heroSection.querySelector('.hero-bg') : null;
    if (heroSection && heroBg) {
      heroSection.addEventListener('mousemove', (e) => {
        const r = heroSection.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        heroBg.style.setProperty('--px', (x * 26).toFixed(1) + 'px');
        heroBg.style.setProperty('--py', (y * 26).toFixed(1) + 'px');
      });
      heroSection.addEventListener('mouseleave', () => {
        heroBg.style.setProperty('--px', '0px');
        heroBg.style.setProperty('--py', '0px');
      });
    }

    const addTilt = (el, max = 6) => {
      if (!el) return;
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    };
    addTilt(document.querySelector('.guest-card'));
    addTilt(document.querySelector('.invitation-frame'), 5);
  }

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      mainNav.classList.toggle('open');
    });
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        mainNav.classList.remove('open');
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ---------- Countdown timer ---------- */
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');
  const countdownEl = document.getElementById('countdown');

  if (countdownEl && cdDays && cdHours && cdMins && cdSecs) {
    const eventDate = new Date('2026-07-15T11:00:00+05:30').getTime();
    const pad = (n) => String(n).padStart(2, '0');

    const setDigit = (el, value) => {
      const str = pad(value);
      if (el.textContent === str) return;
      el.textContent = str;
      el.classList.remove('pulse');
      void el.offsetWidth;
      el.classList.add('pulse');
    };

    let timerId;
    function updateCountdown() {
      const diff = eventDate - Date.now();

      if (diff <= 0) {
        countdownEl.innerHTML = '<p style="font-weight:600;letter-spacing:1px;">The Inaugural Ceremony is here — welcome!</p>';
        clearInterval(timerId);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      setDigit(cdDays, days);
      setDigit(cdHours, hours);
      setDigit(cdMins, mins);
      setDigit(cdSecs, secs);
    }

    updateCountdown();
    timerId = setInterval(updateCountdown, 1000);
  }

  /* ---------- Invitation modal ---------- */
  const modal = document.getElementById('invitationModal');
  const openBtn = document.getElementById('openInvitation');
  const closeBtn = document.getElementById('closeModal');
  const backdrop = document.getElementById('modalBackdrop');

  if (modal && openBtn && closeBtn && backdrop) {
    function openModal() {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeModal() {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
