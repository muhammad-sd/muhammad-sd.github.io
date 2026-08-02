// ============================================
// Shahadat Portfolio — JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Nav scroll behaviour ----------
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ---------- Mobile nav toggle ----------
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      toggle.setAttribute('aria-expanded', isOpen);
      const bars = toggle.querySelectorAll('span');
      if (isOpen) {
        bars[0].style.transform = 'translateY(7px) rotate(45deg)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
      }
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.querySelectorAll('span').forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
      });
    });
  }

  // ---------- Scroll reveal ----------
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  document.querySelectorAll('.stagger-children').forEach(parent => {
    Array.from(parent.children).forEach((child, i) => {
      child.classList.add('reveal');
      child.style.transitionDelay = `${i * 0.08}s`;
      observer.observe(child);
    });
  });

  // ---------- Hero parallax ----------
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      heroBg.style.transform = `scale(1.05) translateY(${window.scrollY * 0.18}px)`;
    }, { passive: true });
  }

  // ---------- Active nav on scroll ----------
  const navSectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        document.querySelectorAll('.nav-links a').forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.35 });
  document.querySelectorAll('section[id]').forEach(s => navSectionObserver.observe(s));

  // ---------- Counter animation ----------
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const value = target * eased;
      el.textContent = (Number.isInteger(target) ? Math.round(value) : value.toFixed(1)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
        counterObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.about-stats').forEach(el => counterObs.observe(el));

  // ---------- Fieldwork scroller — duplicate slides for seamless loop ----------
  const track = document.getElementById('fieldworkTrack');
  if (track) {
    const slides = Array.from(track.children);
    slides.forEach(slide => {
      const clone = slide.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
  }

  // ---------- Project card click → modal ----------
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const key = card.dataset.modal;
      if (key) openModal(key);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const key = card.dataset.modal;
        if (key) openModal(key);
      }
    });
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
  });

  // ---------- Modal logic ----------
  const overlay  = document.getElementById('modal-overlay');
  const modalBox = document.getElementById('modal-box');
  const closeBtn = document.getElementById('modal-close');
  const content  = document.getElementById('modal-content');

  window.openModal = function(key) {
    const d = window.MODALS[key];
    if (!d) return;

    const metaHTML = (d.meta || []).map(m => `
      <div class="modal-meta-item">
        <span class="modal-meta-label">${m.label}</span>
        <span class="modal-meta-val">${m.val}</span>
      </div>`).join('');

    content.innerHTML = `
      <div class="modal-tag">${d.tag}</div>
      <h2 id="modal-title">${d.title}</h2>
      <div class="modal-org">${d.org}</div>
      <div class="modal-meta">${metaHTML}</div>
      <div class="modal-body">${d.body}</div>`;

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

});


document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('fieldworkTrack');
  const prevBtn = document.getElementById('fieldworkPrev');
  const nextBtn = document.getElementById('fieldworkNext');

  if (!track || !prevBtn || !nextBtn) return;

  const scrollStep = 530; // Slide width + gap
  let isHovered = false;

  // 1. Auto-scroll interval (every 3 seconds)
  let autoScroll = setInterval(() => {
    if (!isHovered) {
      // Loop back to start if reached the end
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: scrollStep, behavior: 'smooth' });
      }
    }
  }, 3000);

  // 2. Pause auto-scroll on hover
  track.addEventListener('mouseenter', () => isHovered = true);
  track.addEventListener('mouseleave', () => isHovered = false);
  prevBtn.addEventListener('mouseenter', () => isHovered = true);
  prevBtn.addEventListener('mouseleave', () => isHovered = false);
  nextBtn.addEventListener('mouseenter', () => isHovered = true);
  nextBtn.addEventListener('mouseleave', () => isHovered = false);

  // 3. Arrow Click Handlers
  nextBtn.addEventListener('click', () => {
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: scrollStep, behavior: 'smooth' });
    }
  });

  prevBtn.addEventListener('click', () => {
    if (track.scrollLeft <= 0) {
      track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: -scrollStep, behavior: 'smooth' });
    }
  });
});