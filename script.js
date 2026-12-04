(function () {
  'use strict';
  var d = document, reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  // Discreet loader
  var loader = $('.loader');
  function hideLoader() { if (loader) loader.classList.add('done'); }
  window.addEventListener('load', function () { setTimeout(hideLoader, 250); });
  setTimeout(hideLoader, 2500);

  // Header state
  var header = $('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
  }
  onScroll();

  // Mobile menu
  var burger = $('.burger'), menu = $('#menu');
  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
    d.body.style.overflow = open ? 'hidden' : '';
    if (open) menu.removeAttribute('hidden');
  }
  if (burger && menu) {
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 980) setMenu(false); });
  }

  // Scroll reveal with staggered children
  $$('[data-stagger]').forEach(function (g) {
    $$('.rv', g).forEach(function (el, i) { el.style.setProperty('--i', i % 4); });
  });
  var items = $$('.rv, .steps li');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Subtle parallax (scroll + pointer) on the hero composition
  var depthEls = $$('[data-depth]'), stage = $('.stage'), px = 0, py = 0, ticking = false;
  function paint() {
    var sy = Math.min(window.scrollY, 700);
    depthEls.forEach(function (el) {
      var k = parseFloat(el.dataset.depth);
      el.style.transform = 'translate3d(' + (px * k).toFixed(1) + 'px,' + (py * k - sy * k * 0.006).toFixed(1) + 'px,0)';
    });
    ticking = false;
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }
  window.addEventListener('scroll', function () { onScroll(); if (!reduce && stage) request(); }, { passive: true });
  if (stage && !reduce && window.matchMedia('(hover: hover)').matches) {
    d.addEventListener('mousemove', function (e) {
      px = (e.clientX / window.innerWidth - 0.5) * 2;
      py = (e.clientY / window.innerHeight - 0.5) * 2;
      request();
    });
  }

  // FAQ: keep one answer open at a time
  var faq = $$('.faq details');
  faq.forEach(function (det) {
    det.addEventListener('toggle', function () {
      if (det.open) faq.forEach(function (o) { if (o !== det) o.open = false; });
    });
  });

  // Enquiry form: opens the visitor's email app. No backend, nothing is stored.
  var form = $('#enquiry');
  if (form) {
    var status = $('.status', form), email = form.getAttribute('data-email');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = false;
      $$('input[required],textarea[required]', form).forEach(function (f) {
        var ok = f.value.trim() && f.checkValidity();
        f.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !bad) { f.focus(); bad = true; }
      });
      if (bad) {
        status.className = 'status err';
        status.textContent = 'Please complete your name, a valid email and your project details.';
        return;
      }
      var v = new FormData(form);
      var subject = 'Website enquiry from ' + v.get('name');
      var body = 'Name: ' + v.get('name') + '\nEmail: ' + v.get('email') + '\nBusiness: ' + v.get('business') + '\n\nProject: ' + v.get('message');
      status.className = 'status';
      status.textContent = 'Opening your email app with the message prepared. If nothing opens, write to ' + email + ' directly.';
      window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
