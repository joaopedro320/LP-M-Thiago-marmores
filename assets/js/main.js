(function () {
  'use strict';
  var Q = window.QH4;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---- links de WhatsApp ---- */
  function waUrl(msg) {
    return 'https://wa.me/' + Q.whatsapp + '?text=' + encodeURIComponent(msg || Q.defaultMsg);
  }
  $$('[data-wa]').forEach(function (a) {
    a.href = waUrl(a.getAttribute('data-wa-msg'));
    a.addEventListener('click', function () {
      window.qh4Track('whatsapp_click', { wa_local: a.getAttribute('data-wa-local') || 'desconhecido' });
    });
  });
  $$('[data-track]').forEach(function (a) {
    a.addEventListener('click', function () { window.qh4Track(a.getAttribute('data-track')); });
  });

  /* ---- header sólido ao rolar ---- */
  var top = $('#top');
  function onScroll() { top.classList.toggle('is-solid', window.scrollY > 40); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- parallax leve no hero ---- */
  var img = $('#heroImg');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (img && !reduce) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, 700);
        img.style.transform = 'translate3d(0,' + (y * -0.06) + 'px,0)';
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---- scroll reveal ---- */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    rv.forEach(function (el, i) {
      el.style.transitionDelay = ((i % 4) * 70) + 'ms';
      io.observe(el);
    });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- vídeo da fábrica: toca mudo quando aparece na tela ---- */
  var vid = $('#estrVideo');
  if (vid && 'IntersectionObserver' in window && !reduce) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
        else if (!vid.paused) { vid.pause(); }
      });
    }, { threshold: 0.4 });
    vio.observe(vid);
  }
  if (vid) {
    vid.addEventListener('play', function once() {
      window.qh4Track('video_play', { video: 'serra_ponte_cnc' });
      vid.removeEventListener('play', once);
    });
  }

  /* ---- lightbox ---- */
  var lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  if (lb && typeof lb.showModal === 'function') {
    $$('[data-lb]').forEach(function (b) {
      b.addEventListener('click', function () {
        lbImg.src = b.getAttribute('data-lb');
        lbImg.alt = b.getAttribute('data-cap') || '';
        lbCap.textContent = b.getAttribute('data-cap') || '';
        lb.showModal();
      });
    });
    $('.lb__x').addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  }
})();
