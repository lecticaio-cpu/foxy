import './style.css';

document.addEventListener('DOMContentLoaded', () => {

  /* ═══════════════════════════════════════
     1. MOBILE MENU
     ═══════════════════════════════════════ */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu    = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('mobile-menu-open');
    });

    // Close when clicking a link inside mobile menu
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('mobile-menu-open');
      });
    });

    // Close button
    const closeMobileMenu = document.getElementById('close-mobile-menu');
    if (closeMobileMenu) {
      closeMobileMenu.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('mobile-menu-open');
      });
    }
  }

  /* ═══════════════════════════════════════
     2. BOOKING MODAL
     ═══════════════════════════════════════ */
  const bookBtns     = document.querySelectorAll('.book-btn');
  const bookingModal = document.getElementById('booking-modal');
  const closeModal   = document.getElementById('close-modal');

  const openModal = () => {
    if (!bookingModal) return;
    bookingModal.classList.remove('hidden');
    bookingModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  };

  const hideModal = () => {
    if (!bookingModal) return;
    bookingModal.classList.add('hidden');
    bookingModal.classList.remove('flex');
    document.body.style.overflow = '';
  };

  bookBtns.forEach(btn => btn.addEventListener('click', openModal));

  if (closeModal) closeModal.addEventListener('click', hideModal);

  // Close on backdrop click
  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) hideModal();
    });
  }

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideModal();
  });

  /* ═══════════════════════════════════════
     3. FORM SUBMISSION (mock)
     ═══════════════════════════════════════ */
  const submitBtn = document.querySelector('.book-btn-submit');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const name = document.getElementById('name')?.value.trim();
      const date = document.getElementById('date')?.value;

      if (!name || !date) {
        showToast('Please fill in all fields.', 'warning');
        return;
      }

      hideModal();
      showToast(`Thanks, ${name}! Your appointment is confirmed.`, 'success');

      // Reset form
      document.getElementById('name').value = '';
      document.getElementById('date').value = '';
    });
  }

  /* ═══════════════════════════════════════
     4. TOAST NOTIFICATIONS
     ═══════════════════════════════════════ */
  function showToast(message, type = 'success') {
    // Remove existing toast if any
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success'
      ? 'bg-primary text-background-dark'
      : 'bg-red-500 text-white'}`;
    toast.innerHTML = `
      <span class="flex items-center gap-2">
        <span class="material-symbols-outlined text-lg">${type === 'success' ? 'check_circle' : 'warning'}</span>
        ${message}
      </span>`;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add('show'));
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  /* ═══════════════════════════════════════
     5. SMOOTH SCROLL for anchor links
     ═══════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return; // plain "#" just goes to top

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const headerHeight = document.querySelector('header')?.offsetHeight || 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }

      // Close mobile menu if open
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('mobile-menu-open');
      }
    });
  });

  /* ═══════════════════════════════════════
     6. SCROLL REVEAL ANIMATIONS
     ═══════════════════════════════════════ */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ═══════════════════════════════════════
     7. ACTIVE NAV LINK HIGHLIGHT
     ═══════════════════════════════════════ */
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  // Add nav-link class
  navLinks.forEach(link => link.classList.add('nav-link'));

  const activateLink = () => {
    let current = '';
    const headerH = document.querySelector('header')?.offsetHeight || 0;

    sections.forEach(section => {
      const top = section.offsetTop - headerH - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', activateLink, { passive: true });
  activateLink();

  /* ═══════════════════════════════════════
     8. GALLERY LIGHTBOX
     ═══════════════════════════════════════ */
  const galleryItems = document.querySelectorAll('#gallery .grid > div');
  galleryItems.forEach(item => {
    item.classList.add('gallery-item');
    item.addEventListener('click', () => {
      const bg = item.style.backgroundImage;
      if (!bg) return;
      const url = bg.replace(/url\(["']?/, '').replace(/["']?\)/, '');
      openLightbox(url, item.getAttribute('data-alt') || '');
    });
  });

  function openLightbox(src, alt) {
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm flex items-center justify-center p-6 cursor-zoom-out';
    overlay.innerHTML = `<img src="${src}" alt="${alt}" class="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain animate-fade-in-up" />`;
    overlay.addEventListener('click', () => {
      overlay.style.opacity = '0';
      overlay.style.transition = 'opacity 0.3s ease';
      setTimeout(() => overlay.remove(), 300);
    });
    document.body.appendChild(overlay);
  }

  /* ═══════════════════════════════════════
     9. FLOATING BADGE ANIMATION
     ═══════════════════════════════════════ */
  const badge = document.querySelector('.absolute.-bottom-6');
  if (badge) badge.classList.add('float-badge');

  /* ═══════════════════════════════════════
     10. HEADER SCROLL SHADOW
     ═══════════════════════════════════════ */
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('shadow-md');
      } else {
        header.classList.remove('shadow-md');
      }
    }, { passive: true });
  }

  /* ═══════════════════════════════════════
     11. ANIMATED COUNTER (15+ years)
     ═══════════════════════════════════════ */
  const counterEl = document.querySelector('.text-primary.font-bold.text-2xl');
  if (counterEl) {
    let counted = false;
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
          counted = true;
          animateCounter(counterEl, 0, 15, 1200);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    countObserver.observe(counterEl);
  }

  function animateCounter(el, start, end, duration) {
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(start + (end - start) * eased);
      el.textContent = current + '+';
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
});
