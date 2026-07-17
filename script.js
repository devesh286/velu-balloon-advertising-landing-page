/* ============================================================
   VELU BALLOON ADVERTISING — SCRIPTS
   Minimal vanilla JS: mobile nav, sticky header, scroll-reveal,
   FAQ accordion, form handler
   ============================================================ */

(function () {
  'use strict';

  // ── DOM REFS ──
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileLinks = mobileNav.querySelectorAll('a');
  const revealEls = document.querySelectorAll('.reveal');
  const faqItems = document.querySelectorAll('.faq-item');

  // ── STICKY HEADER ──
  let lastScroll = 0;
  function onScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── MOBILE NAV TOGGLE ──
  function toggleMobileNav() {
    const isOpen = mobileNav.classList.toggle('open');
    menuToggle.classList.toggle('active');
    document.body.style.overflow = isOpen ? 'hidden' : '';
    menuToggle.setAttribute('aria-expanded', isOpen);
  }

  menuToggle.addEventListener('click', toggleMobileNav);

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (mobileNav.classList.contains('open')) {
        toggleMobileNav();
      }
    });
  });

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      toggleMobileNav();
    }
  });

  // ── SCROLL REVEAL ──
  // Respects prefers-reduced-motion via CSS (no transform/opacity changes)
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // If reduced motion or no IO support, reveal all immediately
    revealEls.forEach(function (el) {
      el.classList.add('revealed');
    });
  }

  // ── FAQ ACCORDION ──
  faqItems.forEach(function (item) {
    var question = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');

    question.addEventListener('click', function () {
      var isActive = item.classList.contains('active');

      // Close all
      faqItems.forEach(function (otherItem) {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').style.maxHeight = null;
      });

      // Toggle current
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // ── FORM SUBMISSION (prevent default, show confirmation) ──
  var form = document.getElementById('quote-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('.btn-submit');
      var originalText = btn.textContent;
      btn.textContent = 'Request Sent ✓';
      btn.style.background = '#25D366';
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 3000);
    });
  }

  // ── SMOOTH SCROLL POLYFILL (for anchors) ──
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerHeight = header.offsetHeight;
        var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      }
    });
  });

})();
