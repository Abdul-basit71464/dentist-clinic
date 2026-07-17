/**
 * ============================================================
 * DENTCARE CLINIC — script.js
 * Author  : Abdul Basit
 * Project : Dentist Clinic (University Semester Project)
 * ============================================================
 *
 * TABLE OF CONTENTS
 * -----------------
 * 1.  DOM Ready Helper
 * 2.  Loading Screen
 * 3.  Sticky Navbar & Active Link Highlight
 * 4.  Mobile Navigation (Hamburger Menu)
 * 5.  Smooth Scrolling
 * 6.  Scroll-to-Top Button
 * 7.  Scroll-Triggered Animations (Intersection Observer)
 * 8.  Animated Statistics Counter
 * 9.  Testimonials Slider
 * 10. FAQ Accordion
 * 11. Appointment Form Validation & Submission
 * 12. Toast Notification
 * 13. Navbar Link Active State on Scroll (Spy)
 * 14. Set Minimum Date on Date Picker
 * 15. Initialize All Features
 * ============================================================
 */

'use strict';

/* ============================================================
   1. DOM READY HELPER
   ============================================================ */
/**
 * Runs callback after the DOM is fully parsed.
 * @param {Function} fn
 */
function onReady(fn) {
  if (document.readyState !== 'loading') {
    fn();
  } else {
    document.addEventListener('DOMContentLoaded', fn);
  }
}

/* ============================================================
   2. LOADING SCREEN
   ============================================================ */
/**
 * Hides the loading overlay once the page has fully loaded.
 * A minimum display time of 800ms ensures the animation is seen.
 */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  const MIN_DISPLAY = 900; // ms
  const startTime = Date.now();

  window.addEventListener('load', () => {
    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, MIN_DISPLAY - elapsed);

    setTimeout(() => {
      loader.classList.add('hidden');
      // Remove from DOM after transition to free memory
      loader.addEventListener('transitionend', () => loader.remove(), { once: true });
    }, remaining);
  });
}

/* ============================================================
   3. STICKY NAVBAR
   ============================================================ */
/**
 * Adds `.scrolled` class to the header when user scrolls past 60px.
 * This triggers the glass-morphism navbar appearance.
 */
function initStickyNavbar() {
  const header = document.getElementById('header');
  if (!header) return;

  const SCROLL_THRESHOLD = 60;

  const handleScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > SCROLL_THRESHOLD);
  };

  // Use passive listener for performance
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on init
}

/* ============================================================
   4. MOBILE NAVIGATION
   ============================================================ */
/**
 * Toggles the mobile slide-in nav panel.
 * Creates and manages an overlay backdrop.
 * Closes on: overlay click, nav link click, Escape key.
 */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  // Create overlay element
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  document.body.appendChild(overlay);

  /** Opens the mobile menu */
  const openMenu = () => {
    hamburger.classList.add('open');
    navLinks.classList.add('open');
    overlay.classList.add('show');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden'; // prevent scroll behind menu
  };

  /** Closes the mobile menu */
  const closeMenu = () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    overlay.classList.remove('show');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  // Toggle on hamburger click
  hamburger.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Close when clicking overlay
  overlay.addEventListener('click', closeMenu);

  // Close when clicking a nav link
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) closeMenu();
  });
}

/* ============================================================
   5. SMOOTH SCROLLING
   ============================================================ */
/**
 * Intercepts anchor clicks and scrolls smoothly to target section.
 * Accounts for the fixed navbar height offset.
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerHeight = document.getElementById('header')?.offsetHeight || 80;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
}

/* ============================================================
   6. SCROLL-TO-TOP BUTTON
   ============================================================ */
/**
 * Shows the scroll-to-top button after scrolling 400px.
 * Clicking it smoothly scrolls back to the top.
 */
function initScrollToTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   7. SCROLL-TRIGGERED ANIMATIONS (INTERSECTION OBSERVER)
   ============================================================ */
/**
 * Uses IntersectionObserver to add `.visible` class to elements
 * when they enter the viewport, triggering their CSS transitions.
 * Targets: .animate-up, .scroll-animate-left, .scroll-animate-right
 * Also handles the about/appointment sections using the hero classes.
 */
function initScrollAnimations() {
  const animateSelectors = [
    '.animate-up',
    '.scroll-animate-left',
    '.scroll-animate-right',
  ];

  // Also handle about and appointment animate-left / animate-right
  // when they are NOT in the hero (hero ones run on page load via CSS)
  const deferredSelectors = [
    '.about-grid .animate-left',
    '.about-grid .animate-right',
    '.appointment-wrapper .animate-left',
    '.appointment-wrapper .animate-right',
  ];

  // Reset hero-section animate classes for scroll re-use
  deferredSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.style.opacity = '0';
      el.style.transform = sel.includes('left') ? 'translateX(-40px)' : 'translateX(40px)';
      el.style.transition = 'opacity .8s ease, transform .8s ease';
    });
  });

  const allSelectors = [...animateSelectors, ...deferredSelectors].join(', ');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // For inline-styled deferred elements, apply visible styles
          if (entry.target.style.opacity === '0') {
            entry.target.style.opacity  = '1';
            entry.target.style.transform = 'translate(0)';
          }
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  document.querySelectorAll(allSelectors).forEach(el => observer.observe(el));
}

/* ============================================================
   8. ANIMATED STATISTICS COUNTER
   ============================================================ */
/**
 * Animates numeric counters from 0 to their target value
 * using requestAnimationFrame for smooth, performant animation.
 * Triggered once when the stats section enters the viewport.
 */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  /** Easing function — ease out quad */
  const easeOutQuad = t => t * (2 - t);

  /**
   * Animates a single counter element.
   * @param {HTMLElement} el
   */
  const animateCounter = (el) => {
    const target   = parseInt(el.getAttribute('data-target'), 10);
    const suffix   = el.getAttribute('data-suffix') || '';
    const duration = 2000; // ms
    const startTime = performance.now();

    const tick = (currentTime) => {
      const elapsed  = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOutQuad(progress);
      const current  = Math.floor(eased * target);

      // Format large numbers with commas
      el.textContent = current.toLocaleString() + (progress < 1 ? '' : suffix);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    };

    requestAnimationFrame(tick);
  };

  // Use IntersectionObserver to trigger counters when visible
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => observer.observe(el));
}

/* ============================================================
   9. TESTIMONIALS SLIDER
   ============================================================ */
/**
 * A fully accessible, auto-playing testimonial slider with:
 * - Previous / Next buttons
 * - Clickable dot indicators
 * - Auto-play every 5 seconds (pauses on hover/focus)
 * - Touch/swipe support on mobile
 * - Keyboard arrow key support
 */
function initTestimonialsSlider() {
  const slider     = document.getElementById('testimonialSlider');
  const prevBtn    = document.getElementById('sliderPrev');
  const nextBtn    = document.getElementById('sliderNext');
  const dotsContainer = document.getElementById('sliderDots');
  if (!slider || !prevBtn || !nextBtn || !dotsContainer) return;

  const slides = slider.querySelectorAll('.testimonial-slide');
  const total  = slides.length;
  let current  = 0;
  let autoPlay = null;
  let touchStartX = 0;

  /** Creates dot buttons */
  const buildDots = () => {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });
  };

  /** Updates the slider position and active dot */
  const goTo = (index) => {
    current = (index + total) % total;
    slider.style.transform = `translateX(-${current * 100}%)`;
    slider.style.transition = 'transform .5s cubic-bezier(.4,0,.2,1)';

    // Sync dots
    dotsContainer.querySelectorAll('.dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
      dot.setAttribute('aria-selected', i === current ? 'true' : 'false');
    });
  };

  /** Starts the auto-play interval */
  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlay = setInterval(() => goTo(current + 1), 5000);
  };

  /** Stops the auto-play interval */
  const stopAutoPlay = () => {
    if (autoPlay) { clearInterval(autoPlay); autoPlay = null; }
  };

  // Make the slider a flex container for transform sliding
  slider.style.display = 'flex';
  slider.style.transform = 'translateX(0)';

  buildDots();

  prevBtn.addEventListener('click', () => { goTo(current - 1); startAutoPlay(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); startAutoPlay(); });

  // Pause auto-play on hover/focus for accessibility
  const wrapper = slider.closest('.testimonials-slider-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', stopAutoPlay);
    wrapper.addEventListener('mouseleave', startAutoPlay);
    wrapper.addEventListener('focusin',    stopAutoPlay);
    wrapper.addEventListener('focusout',   startAutoPlay);
  }

  // Keyboard navigation
  slider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  { goTo(current - 1); startAutoPlay(); }
    if (e.key === 'ArrowRight') { goTo(current + 1); startAutoPlay(); }
  });

  // Touch / swipe support
  slider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoPlay();
  }, { passive: true });

  slider.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
    }
    startAutoPlay();
  }, { passive: true });

  startAutoPlay();
}

/* ============================================================
   10. FAQ ACCORDION
   ============================================================ */
/**
 * Accordion that opens one item at a time.
 * Clicking an open item collapses it (toggle behavior).
 * Fully accessible with aria-expanded attributes.
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all items
      faqItems.forEach(other => {
        other.classList.remove('active');
        const q = other.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });

      // Toggle clicked item
      if (!isOpen) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');

        // Smooth scroll into view if partially hidden
        setTimeout(() => {
          const rect = item.getBoundingClientRect();
          if (rect.bottom > window.innerHeight) {
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }, 350);
      }
    });
  });
}

/* ============================================================
   11. APPOINTMENT FORM
   ============================================================ */
/**
 * Client-side form validation with inline error messages,
 * visual error states, and a success toast on valid submission.
 *
 * Validated fields:
 * - name    : required, min 2 chars
 * - email   : required, valid format
 * - phone   : required, at least 7 digits
 * - date    : required, must not be in the past
 * - service : required
 */
function initAppointmentForm() {
  const form = document.getElementById('appointmentForm');
  if (!form) return;

  /** Displays an inline error under a field */
  const showError = (input, message) => {
    clearError(input);
    input.classList.add('error');

    const err = document.createElement('span');
    err.className = 'form-error';
    err.setAttribute('role', 'alert');
    err.textContent = message;
    err.style.cssText = `
      display:block; color:#ef4444; font-size:.76rem;
      font-weight:500; margin-top:5px; padding-left:2px;
    `;
    input.closest('.form-group').appendChild(err);
  };

  /** Clears the error state from a field */
  const clearError = (input) => {
    input.classList.remove('error');
    const existing = input.closest('.form-group')?.querySelector('.form-error');
    if (existing) existing.remove();
  };

  /** Shows a green checkmark indicator on valid field */
  const showValid = (input) => {
    clearError(input);
    input.classList.remove('error');
  };

  /** Validates a single field, returns true if valid */
  const validateField = (input) => {
    const val = input.value.trim();
    const id  = input.id;

    if (id === 'apptName') {
      if (!val)          { showError(input, 'Please enter your full name.');   return false; }
      if (val.length < 2){ showError(input, 'Name must be at least 2 characters.'); return false; }
    }

    if (id === 'apptEmail') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!val)               { showError(input, 'Please enter your email address.');   return false; }
      if (!emailRegex.test(val)){ showError(input, 'Please enter a valid email address.'); return false; }
    }

    if (id === 'apptPhone') {
      const digitsOnly = val.replace(/\D/g, '');
      if (!val)              { showError(input, 'Please enter your phone number.');      return false; }
      if (digitsOnly.length < 7){ showError(input, 'Please enter a valid phone number.'); return false; }
    }

    if (id === 'apptDate') {
      if (!val) { showError(input, 'Please select your preferred date.'); return false; }
      const selected = new Date(val);
      const today    = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) { showError(input, 'Please select a future date.'); return false; }
    }

    if (id === 'apptService') {
      if (!val) { showError(input, 'Please select a service.'); return false; }
    }

    showValid(input);
    return true;
  };

  // Live validation on blur (after user leaves a field)
  form.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validateField(input);
    });
  });

  // Form submit handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all required fields
    const fields   = ['apptName', 'apptEmail', 'apptPhone', 'apptDate', 'apptService'];
    let   isValid  = true;
    let   firstErr = null;

    fields.forEach(id => {
      const input = document.getElementById(id);
      if (!input) return;
      if (!validateField(input)) {
        isValid = false;
        if (!firstErr) firstErr = input;
      }
    });

    if (!isValid) {
      // Focus the first invalid field
      firstErr?.focus();
      firstErr?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('Please fix the errors above.', 'error');
      return;
    }

    // Simulate form submission (replace with real API call)
    const submitBtn = form.querySelector('[type="submit"]');
    const originalHTML = submitBtn.innerHTML;

    submitBtn.disabled  = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Booking...';

    setTimeout(() => {
      form.reset();
      submitBtn.disabled  = false;
      submitBtn.innerHTML = originalHTML;
      showToast('Appointment booked! We\'ll confirm shortly.', 'success');
    }, 1800);
  });
}

/* ============================================================
   12. TOAST NOTIFICATION
   ============================================================ */
/**
 * Displays a brief toast notification at the bottom of the screen.
 * @param {string}  message   - Text to display
 * @param {string}  [type]    - 'success' | 'error' | '' (default dark)
 * @param {number}  [duration] - Display duration in ms (default 3500)
 */
function showToast(message, type = '', duration = 3500) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  // Clear any ongoing hide timer
  if (toast._hideTimer) clearTimeout(toast._hideTimer);

  toast.textContent  = message;
  toast.className    = `toast show ${type}`.trim();

  toast._hideTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

/* ============================================================
   13. SCROLL SPY — ACTIVE NAV LINK
   ============================================================ */
/**
 * Highlights the nav link corresponding to the section
 * currently visible in the viewport using IntersectionObserver.
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const sectionMap = {};
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) sectionMap[href.slice(1)] = link;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => link.classList.remove('active'));
          if (sectionMap[id]) sectionMap[id].classList.add('active');
        }
      });
    },
    {
      rootMargin: '-40% 0px -55% 0px', // activate when section is in the middle 5% of screen
      threshold: 0,
    }
  );

  sections.forEach(section => observer.observe(section));
}

/* ============================================================
   14. DATE PICKER — SET MINIMUM DATE
   ============================================================ */
/**
 * Prevents patients from booking appointments in the past
 * by setting the min attribute of the date input to today.
 */
function initDatePicker() {
  const dateInput = document.getElementById('apptDate');
  if (!dateInput) return;

  const today = new Date();
  // Format as YYYY-MM-DD (local date, not UTC)
  const yyyy  = today.getFullYear();
  const mm    = String(today.getMonth() + 1).padStart(2, '0');
  const dd    = String(today.getDate()).padStart(2, '0');

  dateInput.min = `${yyyy}-${mm}-${dd}`;
}

/* ============================================================
   15. FAVICON (SVG — INLINE CREATION)
   ============================================================ */
/**
 * Creates a simple SVG favicon programmatically so no
 * external favicon file is required.
 */
function initFavicon() {
  // Only run if no favicon link already exists with a real file
  const existing = document.querySelector('link[rel="icon"]');
  if (!existing) return;

  const svgFavicon = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="22" fill="#1a73e8"/>
      <text y=".9em" font-size="75" x="10" font-family="serif">🦷</text>
    </svg>
  `.trim();

  const blob = new Blob([svgFavicon], { type: 'image/svg+xml' });
  const url  = URL.createObjectURL(blob);

  existing.href = url;
}

/* ============================================================
   16. INITIALIZE ALL FEATURES
   ============================================================ */
/**
 * Calls every feature initializer in the correct order
 * once the DOM is ready.
 */
onReady(() => {
  initLoader();          // 2. Loading screen
  initStickyNavbar();    // 3. Sticky header
  initMobileNav();       // 4. Hamburger menu
  initSmoothScroll();    // 5. Smooth anchors
  initScrollToTop();     // 6. Back-to-top button
  initScrollAnimations();// 7. Scroll-reveal animations
  initCounters();        // 8. Stats counter
  initTestimonialsSlider(); // 9. Testimonials
  initFaqAccordion();    // 10. FAQ accordion
  initAppointmentForm(); // 11. Booking form
  initScrollSpy();       // 13. Active nav highlight
  initDatePicker();      // 14. Min date on date input
  initFavicon();         // 15. SVG favicon
});
