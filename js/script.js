/* ═══════════════════════════════════════════════
   OnlyBordados Medellín — Main Script
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Navbar scroll effect ─── */
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ─── Mobile menu ─── */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
      });
    });
  }

  /* ─── Active nav link on scroll ─── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const onScrollSpy = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };
  window.addEventListener('scroll', onScrollSpy, { passive: true });

  /* ─── Hero rotating text ─── */
  const rotatingEl = document.getElementById('rotating-text');
  if (rotatingEl) {
    const phrases = [
      'Personalizamos sus ideas',
      'Bordados según las tendencias de la moda'
    ];
    let idx = 0;
    rotatingEl.textContent = phrases[0];

    setInterval(() => {
      rotatingEl.style.transform = 'translateY(-100%)';
      rotatingEl.style.opacity = '0';
      setTimeout(() => {
        idx = (idx + 1) % phrases.length;
        rotatingEl.textContent = phrases[idx];
        rotatingEl.style.transform = 'translateY(100%)';
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            rotatingEl.style.transform = 'translateY(0)';
            rotatingEl.style.opacity = '1';
          });
        });
      }, 500);
    }, 5000);
  }

  /* ─── Animated Counters ─── */
  const counters = document.querySelectorAll('[data-counter]');
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.counter);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  /* ─── 3D Tilt on Service Cards ─── */
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -8;
      const rotateY = (x - centerX) / centerX * 8;
      card.style.transform = `translateY(-12px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    });
  });

  /* ─── Gallery Carousel Engine ─── */
  const initCarousel = (trackId, speed = 0.5) => {
    const track = document.getElementById(trackId);
    if (!track) return;

    let scroll = trackId.includes('2') ? 3000 : 0;
    let paused = false;
    let animId;

    track.parentElement.addEventListener('mouseenter', () => paused = true);
    track.parentElement.addEventListener('mouseleave', () => paused = false);

    // Touch support
    let touchStartX = 0;
    let touchScrollStart = 0;
    track.parentElement.addEventListener('touchstart', (e) => {
      paused = true;
      touchStartX = e.touches[0].clientX;
      touchScrollStart = scroll;
    }, { passive: true });

    track.parentElement.addEventListener('touchmove', (e) => {
      const dx = touchStartX - e.touches[0].clientX;
      scroll = touchScrollStart + dx;
    }, { passive: true });

    track.parentElement.addEventListener('touchend', () => {
      paused = false;
    });

    const totalWidth = track.scrollWidth / 2;

    const animate = () => {
      if (!paused) {
        scroll += speed;
        if (speed > 0 && scroll >= totalWidth) scroll = 0;
        if (speed < 0 && scroll <= 0) scroll = totalWidth;
      }
      track.style.transform = `translateX(-${scroll}px)`;
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
  };

  initCarousel('gallery-track-1', 0.5);
  initCarousel('gallery-track-2', -0.4);
  initCarousel('gallery-track-3', 0.35);

  /* ─── Lightbox ─── */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxLabel = document.getElementById('lightbox-label');

  document.querySelectorAll('.gallery-card').forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const label = card.querySelector('.label');
      if (img && lightbox) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxLabel.textContent = label ? label.textContent : '';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ─── Smooth scroll for nav ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ─── Parallax subtle effect on hero ─── */
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < 800) {
        heroContent.style.transform = `translateY(${y * 0.15}px)`;
        heroContent.style.opacity = 1 - (y / 700);
      }
    }, { passive: true });
  }

});
