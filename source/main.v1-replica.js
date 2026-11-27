/* Pragyanam admissions landing — behaviour rebuilt from the live theme JS */
(function () {
  'use strict';

  /* 1. Reviews slider: autoplay (data-autoplay ms), dot navigation, wraps */
  document.querySelectorAll('[data-pgn-reviews-slider]').forEach(function (root) {
    var slides = root.querySelectorAll('.pgn-reviews-slider__slide');
    var dots = root.querySelectorAll('[data-pgn-reviews-dot]');
    var interval = parseInt(root.getAttribute('data-autoplay'), 10) || 0;
    var current = 0, timer = null;
    function show(n) {
      current = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
      dots.forEach(function (d, i) { d.classList.toggle('is-active', i === current); });
    }
    function restart() {
      if (!interval) return;
      clearInterval(timer);
      timer = setInterval(function () { show(current + 1); }, interval);
    }
    dots.forEach(function (d) {
      d.addEventListener('click', function () { show(parseInt(d.getAttribute('data-index'), 10)); restart(); });
    });
    restart();
  });

  /* 2. Achievements Swiper — identical config to the live page */
  window.addEventListener('load', function () {
    if (typeof Swiper === 'undefined') return;
    new Swiper('#pgn-achievements-swiper', {
      slidesPerView: 1.4,
      spaceBetween: 24,
      centeredSlides: true,
      loop: true,
      autoplay: { delay: 4000, disableOnInteraction: false },
      pagination: { el: '#pgn-achievements-swiper .pgn-achievements__pagination', clickable: true },
      breakpoints: {
        640: { slidesPerView: 2.2, spaceBetween: 24 },
        900: { slidesPerView: 3.2, spaceBetween: 32 },
        1200: { slidesPerView: 5, spaceBetween: 32 }
      }
    });
  });

  /* 3. Video modal (theme component) — open with [data-video-src] */
  var vModal = document.querySelector('.pgn-video-modal');
  if (vModal) {
    var wrap = vModal.querySelector('.pgn-video-modal__frame-wrap');
    var ifr = vModal.querySelector('iframe');
    var vid = vModal.querySelector('video');
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-video-src]');
      if (t) {
        e.preventDefault();
        var src = t.getAttribute('data-video-src');
        var isFile = /\.(mp4|webm|ogg)(\?|$)/i.test(src);
        wrap.classList.toggle('is-file', isFile);
        if (isFile) { vid.src = src; vid.play(); } else { ifr.src = src; }
        vModal.classList.add('is-open');
        return;
      }
      if (e.target.closest('.pgn-video-modal__close') || e.target === vModal) {
        vModal.classList.remove('is-open'); ifr.src = ''; vid.pause(); vid.removeAttribute('src');
      }
    });
  }

  /* 4. Fee popup (replaces HubSpot CTA HS_DISPLAY_CALL_TO_ACTION id 398651588337) */
  var popup = document.getElementById('fee-popup');
  function openPopup(e) { if (e) e.preventDefault(); popup.classList.add('is-open'); document.body.style.overflow = 'hidden'; }
  function closePopup() { popup.classList.remove('is-open'); document.body.style.overflow = ''; }
  document.querySelectorAll('[data-open-fee-popup]').forEach(function (a) { a.addEventListener('click', openPopup); });
  popup.addEventListener('click', function (e) { if (e.target === popup || e.target.closest('.pgn-fee-popup__close')) closePopup(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closePopup(); if (vModal) vModal.classList.remove('is-open'); } });

  /* 5. Lead forms — HubSpot-style validation (Name / Email / Phone, all required)
     Submission is a placeholder: wire to HubSpot portal 246117337,
     form 7ec841db-2c2a-4c74-bd0b-79a5b98e8409 (or the new client's form) later. */
  var MSG = {
    required: 'Please complete this required field.',
    email: 'Email must be formatted correctly.',
    phone: 'Please enter a valid 10-digit phone number.'
  };
  function setError(input, msg) {
    var list = input.closest('.hs-form-field').querySelector('.hs-error-msgs');
    list.innerHTML = msg ? '<li><label class="hs-error-msg">' + msg + '</label></li>' : '';
    input.classList.toggle('invalid', !!msg);
  }
  function validate(input) {
    var v = input.value.trim(), msg = '';
    if (!v) msg = MSG.required;
    else if (input.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = MSG.email;
    else if (input.name === 'mobilephone' && !/^\+?[0-9\s-]{10,14}$/.test(v)) msg = MSG.phone;
    setError(input, msg);
    return !msg;
  }
  document.querySelectorAll('[data-pgn-form]').forEach(function (form) {
    var inputs = form.querySelectorAll('.hs-input');
    inputs.forEach(function (i) { i.addEventListener('blur', function () { validate(i); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      inputs.forEach(function (i) { if (!validate(i)) ok = false; });
      if (!ok) return;
      form.innerHTML = '<div class="pgn-form__success">Thanks for submitting the form.</div>';
    });
  });
})();
