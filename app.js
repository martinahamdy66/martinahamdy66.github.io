/* Martina Hamdy — portfolio v2 — motion layer (no dependencies) */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var doc = document.documentElement;

  /* ---------- scroll progress ---------- */
  var bar = document.getElementById('progress');
  function progress() {
    if (!bar) return;
    var max = doc.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  }

  /* ---------- header ---------- */
  var head = document.querySelector('.site-head');
  var lastY = window.scrollY;
  function header() {
    if (!head) return;
    var y = window.scrollY;
    head.classList.toggle('is-stuck', y > 8);
    if (y > 260 && y > lastY + 6) head.classList.add('is-hidden');
    else if (y < lastY - 6 || y < 120) head.classList.remove('is-hidden');
    lastY = y;
  }

  /* ---------- parallax ---------- */
  var px = [].slice.call(document.querySelectorAll('[data-parallax]'));
  function parallax() {
    if (reduce || !px.length) return;
    for (var i = 0; i < px.length; i++) {
      var el = px[i];
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0.06;
      var mid = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = 'translate3d(0,' + (-mid * speed).toFixed(2) + 'px,0)';
    }
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      progress();
      header();
      parallax();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- reveal ---------- */
  var items = [].slice.call(document.querySelectorAll('.reveal,.reveal-img'));
  function revealCheck() {
    if (reduce) return;
    var vh = window.innerHeight || 800;
    for (var i = items.length - 1; i >= 0; i--) {
      var el = items[i], r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) {
        el.classList.add('in');
        items.splice(i, 1);
      }
    }
  }
  window.addEventListener('scroll', revealCheck, { passive: true });
  window.addEventListener('resize', revealCheck);
  window.addEventListener('load', revealCheck);
  revealCheck();

  /* ---------- hover preview on the index ---------- */
  var preview = document.getElementById('preview');
  var canHover = window.matchMedia('(min-width: 900px)').matches;
  if (preview && canHover && !reduce) {
    var pImg = preview.querySelector('img');
    var raf = null, tx = 0, ty = 0;
    var rows = [].slice.call(document.querySelectorAll('.row[data-img]'));

    function place() {
      preview.style.left = tx + 'px';
      preview.style.top = ty + 'px';
      raf = null;
    }
    rows.forEach(function (row) {
      row.addEventListener('mouseenter', function () {
        pImg.src = row.getAttribute('data-img');
        preview.classList.add('is-on');
      });
      row.addEventListener('mousemove', function (e) {
        tx = e.clientX; ty = e.clientY;
        if (!raf) raf = requestAnimationFrame(place);
      });
      row.addEventListener('mouseleave', function () {
        preview.classList.remove('is-on');
      });
    });
  }

  /* ---------- page transition ---------- */
  var wipe = document.getElementById('wipe');
  if (wipe && !reduce) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (!a) return;
      if (a.target === '_blank' || a.hasAttribute('data-no-wipe')) return;
      var href = a.getAttribute('href') || '';
      if (!href || href.charAt(0) === '#' || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;
      if (a.host && a.host !== window.location.host) return;
      e.preventDefault();
      wipe.classList.remove('off');
      wipe.classList.add('on');
      window.setTimeout(function () { window.location.href = a.href; }, 400);
    });
    window.addEventListener('pageshow', function () {
      wipe.classList.remove('on');
      wipe.classList.add('off');
    });
  }
})();
