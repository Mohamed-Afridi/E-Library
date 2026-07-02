/* ============================================================
   BIBLIOVERSE — ANIMATIONS (GSAP + ScrollTrigger)
   ============================================================ */
'use strict';

(function initAnimations() {
  if (typeof gsap === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  /* ── Scroll progress bar ── */
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.prepend(progressBar);
  window.addEventListener('scroll', () => {
    const prog = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    progressBar.style.width = (prog * 100) + '%';
  }, { passive: true });

  /* ── Hero entrance animation ── */
  const tl = gsap.timeline({ delay: 0.2 });

  tl.to('.title-line.line-1', {
    opacity: 1, y: 0, duration: 0.9, ease: 'power4.out',
  })
  .to('.title-line.line-2', {
    opacity: 1, y: 0, duration: 0.9, ease: 'power4.out',
  }, '-=0.6')
  .to('.title-line.line-3', {
    opacity: 1, y: 0, duration: 0.9, ease: 'power4.out',
  }, '-=0.6')
  .to('#hero-subtitle', {
    opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
  }, '-=0.4')
  .to('.hero-cta', {
    opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
  }, '-=0.4')
  .to('.hero-stats', {
    opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
  }, '-=0.3');

  /* ── Hero badge entrance ── */
  gsap.from('.hero-badge', {
    opacity: 0, y: -20, duration: 0.8, delay: 0.1, ease: 'power3.out',
  });

  /* ── Stat number counter ── */
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: function () {
            const v = Math.round(this.targets()[0].val);
            el.textContent = v >= 1000 ? (v / 1000).toFixed(0) + 'k+' : v + (target >= 1000 ? '' : '+');
          },
        });
      },
    });
  });

  /* ── Reveal-up elements via IntersectionObserver (fallback if GSAP ScrollTrigger misses) ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal-up').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.08}s`;
    observer.observe(el);
  });

  /* ── Feature cards stagger ── */
  ScrollTrigger.create({
    trigger: '.features-grid',
    start: 'top 80%',
    once: true,
    onEnter: () => {
      gsap.from('.feature-card', {
        opacity: 0,
        y: 60,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
      });
    },
  });

  /* ── Browse section reveal ── */
  ScrollTrigger.create({
    trigger: '#browse',
    start: 'top 80%',
    once: true,
    onEnter: () => {
      gsap.from('.search-bar-wrap, .filter-chips', {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.6,
        ease: 'power3.out',
      });
    },
  });

  /* ── Navbar scroll effect ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  /* ── Hero scroll indicator hide ── */
  window.addEventListener('scroll', () => {
    const indicator = document.getElementById('hero-scroll');
    if (indicator) {
      indicator.style.opacity = window.scrollY > 100 ? '0' : '1';
    }
  }, { passive: true });

  /* ── Parallax hero content ── */
  window.addEventListener('scroll', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && window.scrollY < window.innerHeight) {
      heroContent.style.transform = `translateY(${window.scrollY * 0.2}px)`;
    }
  }, { passive: true });

  /* ── Book cards stagger on render ── */
  window.animateBooksGrid = function (cards) {
    if (!cards.length) return;
    gsap.from(cards, {
      opacity: 0,
      y: 40,
      scale: 0.92,
      stagger: 0.06,
      duration: 0.5,
      ease: 'power3.out',
    });
  };

  /* ── Particles ── */
  const particleContainer = document.getElementById('particles');
  if (particleContainer) {
    for (let i = 0; i < 25; i++) {
      const p = document.createElement('div');
      p.className = 'particle-dot';
      const size  = Math.random() * 5 + 2;
      const hue   = [270, 210, 45, 160][Math.floor(Math.random() * 4)];
      Object.assign(p.style, {
        width:  size + 'px',
        height: size + 'px',
        left:   Math.random() * 100 + '%',
        top:    Math.random() * 100 + '%',
        background: `hsl(${hue}, 80%, 65%)`,
        '--dur':   (Math.random() * 8 + 5) + 's',
        '--delay': (Math.random() * 4) + 's',
      });
      particleContainer.appendChild(p);
    }
  }

  /* ── Footer reveal ── */
  ScrollTrigger.create({
    trigger: '.footer',
    start: 'top 90%',
    once: true,
    onEnter: () => {
      gsap.from('.footer-brand, .footer-col', {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power2.out',
      });
    },
  });

  /* ── Marquee pause on hover ── */
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    marqueeTrack.addEventListener('mouseenter', () => {
      marqueeTrack.style.animationPlayState = 'paused';
    });
    marqueeTrack.addEventListener('mouseleave', () => {
      marqueeTrack.style.animationPlayState = 'running';
    });
  }

})();

/* ── Custom cursor ── */
(function initCursor() {
  const glow = document.getElementById('cursor-glow');
  const dot  = document.getElementById('cursor-dot');
  if (!glow || !dot) return;

  let mx = 0, my = 0;
  let gx = 0, gy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  function animCursor() {
    gx += (mx - gx) * 0.08;
    gy += (my - gy) * 0.08;
    glow.style.left = gx + 'px';
    glow.style.top  = gy + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();
})();
