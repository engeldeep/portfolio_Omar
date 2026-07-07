/**
 * Omar Reda Portfolio — Main JavaScript
 * Handles all interactive features and animations
 */

(function () {
  'use strict';

  /* ============================================================
     DOM REFERENCES
     ============================================================ */
  const html = document.documentElement;
  const header = document.getElementById('header');
  const navMenu = document.getElementById('navMenu');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelectorAll('.nav-link');
  const themeToggle = document.getElementById('themeToggle');
  const typingText = document.getElementById('typingText');
  const loader = document.getElementById('loader');
  const scrollProgressBar = document.querySelector('.scroll-progress-bar');
  const scrollProgress = document.querySelector('.scroll-progress');
  const backToTop = document.getElementById('backToTop');
  const revealElements = document.querySelectorAll('.reveal');
  const counterNumbers = document.querySelectorAll('.counter-number');
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const testimonialDots = document.querySelectorAll('.dot');
  const certificateModal = document.getElementById('certificateModal');
  const modalImage = document.getElementById('modalImage');
  const certificateImage = document.querySelector('.certificate-image');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  /* ============================================================
     CONSTANTS
     ============================================================ */
  const TYPING_ROLES = [
    'Data Analyst',
    'Business Intelligence Developer',
    'SQL Developer',
    'Power BI Developer'
  ];
  const THEME_KEY = 'portfolio-theme';
  const TYPING_SPEED = 80;
  const DELETING_SPEED = 40;
  const PAUSE_DURATION = 2000;
  const SLIDER_INTERVAL = 5000;

  let typingIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let sliderTimer = null;
  let currentSlide = 0;
  let countersAnimated = false;

  /* ============================================================
     LOADING SCREEN
     ============================================================ */
  function initLoader() {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        loader.setAttribute('aria-hidden', 'true');
      }, 2000);
    });
  }

  /* ============================================================
     THEME TOGGLE (Dark / Light + Local Storage)
     ============================================================ */
  function getSavedTheme() {
    return localStorage.getItem(THEME_KEY) || 'dark';
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  }

  function initTheme() {
    setTheme(getSavedTheme());

    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ============================================================
     TYPING ANIMATION
     ============================================================ */
  function typeEffect() {
    const currentRole = TYPING_ROLES[typingIndex];

    if (isDeleting) {
      typingText.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingText.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? DELETING_SPEED : TYPING_SPEED;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = PAUSE_DURATION;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      typingIndex = (typingIndex + 1) % TYPING_ROLES.length;
      speed = 500;
    }

    setTimeout(typeEffect, speed);
  }

  /* ============================================================
     STICKY NAVBAR
     ============================================================ */
  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  /* ============================================================
     SCROLL PROGRESS BAR
     ============================================================ */
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    scrollProgressBar.style.width = `${progress}%`;
    scrollProgress.setAttribute('aria-valuenow', Math.round(progress));
  }

  /* ============================================================
     BACK TO TOP BUTTON
     ============================================================ */
  function handleBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  function initBackToTop() {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================================
     SMOOTH SCROLL + ACTIVE NAVIGATION
     ============================================================ */
  function initSmoothScroll() {
    const allLinks = document.querySelectorAll('a[href^="#"]');

    allLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });

        closeMobileNav();
      });
    });
  }

  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + header.offsetHeight + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* ============================================================
     MOBILE NAVIGATION
     ============================================================ */
  function closeMobileNav() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  function initMobileNav() {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.classList.toggle('no-scroll', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        closeMobileNav();
      }
    });
  }

  /* ============================================================
     SCROLL REVEAL
     ============================================================ */
  function initScrollReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  /* ============================================================
     ANIMATED COUNTERS
     ============================================================ */
  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'), 10);
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      element.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  function initCounters() {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !countersAnimated) {
            countersAnimated = true;
            counterNumbers.forEach((counter) => animateCounter(counter));
            counterObserver.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );

    const countersSection = document.querySelector('.counters-grid');
    if (countersSection) {
      counterObserver.observe(countersSection);
    }
  }

  /* ============================================================
     TESTIMONIALS AUTO SLIDER
     ============================================================ */
  function goToSlide(index) {
    testimonialSlides.forEach((slide) => slide.classList.remove('active'));
    testimonialDots.forEach((dot) => {
      dot.classList.remove('active');
      dot.setAttribute('aria-selected', 'false');
    });

    currentSlide = index;
    testimonialSlides[currentSlide].classList.add('active');
    testimonialDots[currentSlide].classList.add('active');
    testimonialDots[currentSlide].setAttribute('aria-selected', 'true');
  }

  function nextSlide() {
    const next = (currentSlide + 1) % testimonialSlides.length;
    goToSlide(next);
  }

  function startSlider() {
    sliderTimer = setInterval(nextSlide, SLIDER_INTERVAL);
  }

  function resetSlider() {
    clearInterval(sliderTimer);
    startSlider();
  }

  function initTestimonialSlider() {
    testimonialDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(parseInt(dot.getAttribute('data-slide'), 10));
        resetSlider();
      });
    });

    startSlider();
  }

  /* ============================================================
     IMAGE MODAL (Certificate)
     ============================================================ */
  function openModal(src, alt) {
    modalImage.src = src;
    modalImage.alt = alt;
    certificateModal.removeAttribute('hidden');
    document.body.classList.add('no-scroll');
  }

  function closeModal() {
    certificateModal.setAttribute('hidden', '');
    modalImage.src = '';
    document.body.classList.remove('no-scroll');
  }

  function initModal() {
    if (certificateImage) {
      certificateImage.addEventListener('click', () => {
        openModal(certificateImage.src, certificateImage.alt);
      });

      certificateImage.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(certificateImage.src, certificateImage.alt);
        }
      });
    }

    certificateModal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !certificateModal.hasAttribute('hidden')) {
        closeModal();
      }
    });
  }

  /* ============================================================
     CONTACT FORM
     ============================================================ */
  function initContactForm() {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const subject = document.getElementById('subject');
      const message = document.getElementById('message');

      if (!name.value.trim() || !email.value.trim() || !subject.value.trim() || !message.value.trim()) {
        return;
      }

      const mailtoLink = `mailto:engeldeep12@gmail.com?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(
        `Name: ${name.value}\nEmail: ${email.value}\n\n${message.value}`
      )}`;

      window.location.href = mailtoLink;

      formSuccess.hidden = false;
      contactForm.reset();

      setTimeout(() => {
        formSuccess.hidden = true;
      }, 5000);
    });
  }

  /* ============================================================
     SCROLL HANDLER (Combined)
     ============================================================ */
  function onScroll() {
    handleNavbarScroll();
    updateScrollProgress();
    handleBackToTop();
    updateActiveNav();
  }

  /* ============================================================
     INITIALIZE ALL
     ============================================================ */
  function init() {
    initLoader();
    initTheme();
    initSmoothScroll();
    initMobileNav();
    initScrollReveal();
    initCounters();
    initTestimonialSlider();
    initModal();
    initContactForm();
    initBackToTop();

    typeEffect();

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
