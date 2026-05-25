/* ==========================================================================
   WHITE ROSE — Core JS
   ========================================================================== */

(function() {
  'use strict';

  // ---------- LANGUAGE ----------
  const STORAGE_LANG = 'wr-lang';
  const STORAGE_THEME = 'wr-theme';

  function getLang() {
    return localStorage.getItem(STORAGE_LANG) || 'en';
  }
  function setLang(lang) {
    localStorage.setItem(STORAGE_LANG, lang);
    applyLang(lang);
  }
  function applyLang(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-en]').forEach(el => {
      const v = el.dataset[lang];
      if (v !== undefined) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = v;
        } else {
          el.innerHTML = v;
        }
      }
    });

    document.querySelectorAll('.lang-toggle .a, .lang-toggle .b').forEach(el => {
      el.classList.remove('active');
    });
    document.querySelectorAll('.lang-toggle .' + (lang === 'ar' ? 'b' : 'a')).forEach(el => {
      el.classList.add('active');
    });
  }
  window.setLang = setLang;
  window.getLang = getLang;

  // ---------- THEME ----------
  function getTheme() { return localStorage.getItem(STORAGE_THEME) || 'light'; }
  function setTheme(t) { localStorage.setItem(STORAGE_THEME, t); document.documentElement.dataset.theme = t; }
  window.setTheme = setTheme;
  window.getTheme = getTheme;

  // ---------- NAV ----------
  function initNav() {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    const onScroll = () => {
      if (window.scrollY > 30) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const menuBtn = document.querySelector('.menu-btn');
    const mobile = document.querySelector('.mobile-menu');
    if (menuBtn && mobile) {
      menuBtn.addEventListener('click', () => mobile.classList.toggle('open'));
      mobile.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => mobile.classList.remove('open'));
      });
    }
  }

  // ---------- LANG TOGGLE ----------
  function initLangToggle() {
    document.querySelectorAll('.lang-toggle').forEach(el => {
      el.addEventListener('click', () => {
        const cur = getLang();
        setLang(cur === 'en' ? 'ar' : 'en');
      });
    });
  }

  // ---------- REVEAL ----------
  function initReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal, .reveal-stagger, .split-line').forEach(el => io.observe(el));
  }

  // ---------- SPLIT TEXT into lines ----------
  function splitText() {
    document.querySelectorAll('[data-split]').forEach(el => {
      if (el.dataset.split === 'done') return;
      const text = el.innerHTML;
      const lines = text.split('<br>').map(l => l.trim()).filter(Boolean);
      el.innerHTML = lines.map(l => `<span class="split-line"><span>${l}</span></span>`).join('<br>');
      el.dataset.split = 'done';
    });
  }

  // ---------- CURSOR ----------
  function initCursor() {
    if (matchMedia('(pointer: coarse)').matches) return;
    const c = document.createElement('div');
    c.className = 'cursor';
    document.body.appendChild(c);
    document.body.classList.add('has-cursor');

    let mx = 0, my = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    function loop() {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      c.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    }
    loop();

    const hoverables = 'a, button, .work-card, .svc-row, .client-cell, [data-hover]';
    document.addEventListener('mouseover', e => {
      if (e.target.closest(hoverables)) c.classList.add('hover');
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest(hoverables)) c.classList.remove('hover');
    });
  }

  // ---------- MARQUEE DUPLICATION ----------
  function initMarquee() {
    document.querySelectorAll('.marquee-track').forEach(track => {
      if (track.dataset.dup) return;
      const clone = track.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.parentNode.appendChild(clone);
      track.dataset.dup = '1';
    });
  }

  // ---------- INIT ----------
  function init() {
    setTheme(getTheme());
    applyLang(getLang());
    initNav();
    initLangToggle();
    splitText();
    initReveal();
    initCursor();
    initMarquee();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
