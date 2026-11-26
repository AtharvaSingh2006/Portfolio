(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // Mobile navigation toggle
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
    });
  });

  // Header scroll state & ambient parallax on scroll
  const header = document.querySelector('.site-header');
  const ambientBlobs = Array.from(document.querySelectorAll('.ambient'));
  const parallaxRates = [0.12, -0.09, 0.07];
  let scrollTicking = false;

  const updateOnScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 24);
    if (!reducedMotion) {
      ambientBlobs.forEach((blob, idx) => {
        const rate = parallaxRates[idx] ?? 0.08;
        blob.style.transform = `translate3d(0, ${(y * rate).toFixed(1)}px, 0)`;
      });
    }
    scrollTicking = false;
  };

  updateOnScroll();
  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        requestAnimationFrame(updateOnScroll);
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  // Cursor glow follow effect with smooth lerp
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && !reducedMotion && finePointer) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let initialized = false;
    let rafId = null;

    const animateGlow = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      cursorGlow.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.25 || Math.abs(targetY - currentY) > 0.25) {
        rafId = requestAnimationFrame(animateGlow);
      } else {
        rafId = null;
      }
    };

    window.addEventListener(
      'mousemove',
      e => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!initialized) {
          currentX = targetX;
          currentY = targetY;
          initialized = true;
        }
        cursorGlow.classList.add('is-active');
        if (!rafId) rafId = requestAnimationFrame(animateGlow);
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      cursorGlow.classList.remove('is-active');
    });
  }

  // Staggered reveal animations grouped by parent section
  const revealEls = document.querySelectorAll('.reveal');
  const sectionGroups = new Map();
  revealEls.forEach(el => {
    const parentSection = el.closest('section') || document.body;
    if (!sectionGroups.has(parentSection)) sectionGroups.set(parentSection, []);
    sectionGroups.get(parentSection).push(el);
  });

  const revealDelays = new Map();
  sectionGroups.forEach(group => {
    group.forEach((el, index) => {
      const delay = Math.min(index * 70, 560);
      revealDelays.set(el, delay);
      el.style.setProperty('--reveal-delay', `${delay}ms`);
    });
  });

  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add('is-visible');
            observer.unobserve(el);
            const delay = revealDelays.get(el) || 0;
            window.setTimeout(() => {
              el.style.setProperty('--reveal-delay', '0ms');
            }, delay + 820);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -35px 0px' }
    );
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => {
      el.style.setProperty('--reveal-delay', '0ms');
      el.classList.add('is-visible');
    });
  }

  // 3D tilt effect on project cards
  if (!reducedMotion && finePointer) {
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.12s ease-out, translate 0.3s ease, box-shadow 0.35s ease';
      });

      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const maxTilt = 5.5;
        const rotateY = (x - 0.5) * (maxTilt * 2);
        const rotateX = (0.5 - y) * (maxTilt * 2);
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), translate 0.3s ease, box-shadow 0.35s ease';
        card.style.transform = '';
      });
    });
  }

  // Typewriter effect for hero kicker
  const typewriterEl = document.getElementById('typewriter');
  const phrases = [
    'COMPUTER SCIENCE · AI / ML · SOFTWARE DEVELOPMENT',
    'PYTHON · LANGCHAIN · GENERATIVE AI',
    'MACHINE LEARNING · COMPUTER VISION · NLP'
  ];

  if (typewriterEl && !reducedMotion) {
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    const runTypewriter = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        charIndex -= 1;
        typewriterEl.textContent = currentPhrase.slice(0, charIndex);
        if (charIndex > 0) {
          window.setTimeout(runTypewriter, 26);
        } else {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          window.setTimeout(runTypewriter, 300);
        }
      } else {
        charIndex += 1;
        typewriterEl.textContent = currentPhrase.slice(0, charIndex);
        if (charIndex < currentPhrase.length) {
          window.setTimeout(runTypewriter, 46);
        } else {
          isDeleting = true;
          window.setTimeout(runTypewriter, 2400);
        }
      }
    };

    window.setTimeout(runTypewriter, 2200);
  }

  // Smooth counter with + suffix on completion
  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = el => {
    const target = Number(el.dataset.count);
    if (reducedMotion) {
      el.textContent = `${target}+`;
      return;
    }
    const start = performance.now();
    const duration = 1100;
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      if (progress < 1) {
        el.textContent = String(Math.round(target * eased));
        requestAnimationFrame(tick);
      } else {
        el.textContent = `${target}+`;
      }
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(el => countObserver.observe(el));
  } else {
    counters.forEach(animateCounter);
  }

  // Magnetic hover on buttons
  if (!reducedMotion && finePointer) {
    document.querySelectorAll('.button').forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        btn.style.transition =
          'transform 0.15s ease-out, translate 0.25s ease, background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, color 0.3s ease';
      });

      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        const moveX = relX * 0.2;
        const moveY = relY * 0.26;
        btn.style.transform = `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transition =
          'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), translate 0.25s ease, background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, color 0.3s ease';
        btn.style.transform = '';
      });
    });
  }

  // Current year in footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
