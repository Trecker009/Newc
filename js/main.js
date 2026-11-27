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

  /* 4. Query config: default submit label + thank-you copy for each dropdown option.
     {name}, {email}, {phone} are filled from the submitted form. */
  var QUERIES = {
    'Book School Visit': {
      submit: 'Book My Visit',
      title: 'Your school visit request is in!',
      message: 'Our admissions team will call you on {phone} to confirm a date and time that suits you.'
    },
    'Enquire About Fee': {
      submit: 'Get Fee Structure',
      title: 'Fee details are on the way',
      message: 'We will share the current fee structure at {email}. Take admission now and your fees stay the same for the next 3 years.'
    },
    'General Enquiry': {
      submit: 'Send Enquiry',
      title: 'We have received your enquiry',
      message: 'Our team will get back to you at {email} shortly.'
    },
    'Request a Callback': {
      submit: 'Request Callback',
      title: 'We will call you back soon',
      message: 'An admissions counsellor will call you on {phone} shortly.'
    },
    'Enquire About Admission': {
      submit: 'Submit Enquiry',
      title: 'Admission enquiry received',
      message: 'Our admissions counsellor will contact you at {phone} with seat availability and next steps for Nursery to Grade 12.'
    }
  };

  /* 5. Lead popup: one dialog, two states */
  var popup = document.getElementById('lead-popup');
  var popForm = popup.querySelector('[data-popup-form]');
  var popSubmit = popForm.querySelector('[data-submit-label]');
  var popQuery = popForm.querySelector('select[name="query_type"]');
  var lastTrigger = null;
  var ctaSubmit = null; // submit label set by the CTA that opened the popup

  function showState(name) {
    popup.querySelectorAll('[data-popup-state]').forEach(function (s) {
      s.hidden = s.getAttribute('data-popup-state') !== name;
    });
  }
  function openPopup() {
    popup.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closePopup() {
    popup.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }
  function openFormPopup(trigger) {
    lastTrigger = trigger;
    var query = trigger.getAttribute('data-query') || '';
    popup.querySelector('[data-popup-title]').textContent = trigger.getAttribute('data-popup-title') || 'Admissions Enquiry';
    popup.querySelector('[data-popup-subtitle]').textContent = trigger.getAttribute('data-popup-subtitle') || '';
    popForm.reset();
    clearErrors(popForm);
    popQuery.value = QUERIES[query] ? query : '';
    ctaSubmit = trigger.getAttribute('data-popup-submit');
    popSubmit.textContent = ctaSubmit || (QUERIES[query] ? QUERIES[query].submit : 'Submit');
    showState('form');
    openPopup();
    var first = popForm.querySelector('.hs-input');
    if (first) setTimeout(function () { first.focus(); }, 50);
  }
  function fill(str, data) {
    return str.replace(/\{(\w+)\}/g, function (_, k) { return data[k] || ''; });
  }
  function openThanks(data) {
    var q = QUERIES[data.query] || QUERIES['General Enquiry'];
    var firstName = data.name.split(/\s+/)[0];
    popup.querySelector('[data-ty-greeting]').textContent = 'Thank you, ' + firstName + '!';
    popup.querySelector('[data-ty-title]').textContent = q.title;
    popup.querySelector('[data-ty-message]').textContent = fill(q.message, data);
    popup.querySelector('[data-ty-query]').textContent = data.query;
    showState('thanks');
    if (popup.hidden) openPopup();
    popup.querySelector('.pgn-popup__done').focus();
  }

  document.querySelectorAll('[data-open-popup]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); openFormPopup(a); });
  });
  // Changing the query inside the popup updates the submit label to match it
  popQuery.addEventListener('change', function () {
    var q = QUERIES[popQuery.value];
    if (q) popSubmit.textContent = q.submit;
  });
  popup.addEventListener('click', function (e) {
    if (e.target === popup || e.target.closest('[data-popup-close]')) closePopup();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!popup.hidden) closePopup();
    if (vModal) vModal.classList.remove('is-open');
  });

  /* 6. Lead forms (hero, bottom, popup): Name / Email / Phone / Query, all required */
  var MSG = {
    required: 'Please complete this required field.',
    select: 'Please select an option from the dropdown menu.',
    email: 'Email must be formatted correctly.',
    phone: 'Please enter a valid 10-digit phone number.'
  };
  function setError(input, msg) {
    var list = input.closest('.hs-form-field').querySelector('.hs-error-msgs');
    list.innerHTML = '';
    if (msg) {
      var li = document.createElement('li');
      li.innerHTML = '<label class="hs-error-msg"></label>';
      li.firstChild.textContent = msg;
      list.appendChild(li);
    }
    input.classList.toggle('invalid', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function clearErrors(form) {
    form.querySelectorAll('.hs-input').forEach(function (i) { setError(i, ''); });
  }
  function validate(input) {
    var v = input.value.trim(), msg = '';
    if (!v) msg = input.tagName === 'SELECT' ? MSG.select : MSG.required;
    else if (input.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = MSG.email;
    else if (input.name === 'mobilephone' && v.replace(/\D/g, '').length < 10) msg = MSG.phone;
    setError(input, msg);
    return !msg;
  }

  /* Placeholder: send the lead to HubSpot (or the client's CRM) here.
     Must return a Promise. Fields: firstname, email, mobilephone, query_type. */
  function submitLead(data) {
    return new Promise(function (resolve) { setTimeout(resolve, 400); });
  }

  document.querySelectorAll('[data-pgn-form]').forEach(function (form) {
    var inputs = form.querySelectorAll('.hs-input');
    var btn = form.querySelector('[data-submit-label]');
    inputs.forEach(function (i) {
      i.addEventListener('blur', function () { if (i.value) validate(i); });
      i.addEventListener('change', function () { if (i.classList.contains('invalid')) validate(i); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, firstBad = null;
      inputs.forEach(function (i) { if (!validate(i)) { ok = false; firstBad = firstBad || i; } });
      if (!ok) { firstBad.focus(); return; }
      var data = {
        name: form.firstname.value.trim(),
        email: form.email.value.trim(),
        phone: form.mobilephone.value.trim(),
        query: form.query_type.value
      };
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Submitting…';
      submitLead({ firstname: data.name, email: data.email, mobilephone: data.phone, query_type: data.query })
        .then(function () {
          form.reset();
          clearErrors(form);
          if (form !== popForm) lastTrigger = btn;
          openThanks(data);
        })
        .finally(function () { btn.disabled = false; btn.textContent = label; });
    });
  });
})();
