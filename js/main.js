/* =========================================================
   A3 Medicina Hospitalar e Ocupacional — Scripts
   ========================================================= */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var header = document.getElementById('header');
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('menuToggle');
  var links = document.querySelectorAll('.nav__link');

  /* ---------- Header com sombra ao rolar / transparente sobre o hero ---------- */
  var hero = document.querySelector('.hero');

  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    if (hero) {
      header.classList.toggle('is-over', y < hero.offsetHeight - header.offsetHeight);
      // botão flutuante do WhatsApp só aparece depois de passar boa parte do hero
      document.documentElement.classList.toggle('on-hero', y < hero.offsetHeight * 0.6);
    }
  }
  window.addEventListener('resize', onScroll);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  var backdrop = document.getElementById('navBackdrop');

  var closeTimer;

  function setMenu(open) {
    if (!open && !nav.classList.contains('is-open')) return;
    nav.classList.toggle('is-open', open);
    clearTimeout(closeTimer);
    header.classList.toggle('menu-open', open);
    header.classList.toggle('menu-closing', !open);
    // logo e ícone só voltam ao branco quando o painel já passou por eles
    if (!open) closeTimer = setTimeout(function () { header.classList.remove('menu-closing'); }, 540);
    document.documentElement.classList.toggle('menu-open', open);
    if (backdrop) backdrop.classList.toggle('is-visible', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }

  toggle.addEventListener('click', function () {
    setMenu(!nav.classList.contains('is-open'));
  });

  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
      setMenu(false);
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 960) setMenu(false);
  });

  /* ---------- Animação de entrada ---------- */
  var reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        // pequeno atraso escalonado para itens em grade
        var siblings = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) {
          return c.classList.contains('reveal');
        }) : [];
        var index = siblings.indexOf(el);
        if (siblings.length > 2 && index > 0) el.style.transitionDelay = (index % 6) * 80 + 'ms';
        el.classList.add('is-visible');
        revealObserver.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Link ativo no menu ---------- */
  // só links de âncora da própria página (nas páginas internas os links apontam para a home)
  links = Array.prototype.filter.call(links, function (link) {
    return /^#[\w-]+$/.test(link.getAttribute('href'));
  });
  var sections = links.map(function (link) {
    return document.querySelector(link.getAttribute('href'));
  }).filter(Boolean);

  var ticking = false;

  function updateActiveLink() {
    ticking = false;
    var line = window.scrollY + window.innerHeight * 0.4;
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    var current = null;

    sections.forEach(function (s) {
      var top = s.getBoundingClientRect().top + window.scrollY;
      if (top <= line && top + s.offsetHeight > line) current = s;
    });
    if (atBottom) current = sections[sections.length - 1];

    links.forEach(function (link) {
      link.classList.toggle('is-active', !!current && link.getAttribute('href') === '#' + current.id);
    });
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(updateActiveLink); }
  }, { passive: true });
  updateActiveLink();

  /* ---------- Ano no rodapé ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
