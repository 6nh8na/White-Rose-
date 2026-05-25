/* ==========================================================================
   WHITE ROSE — Dashboard JS
   ========================================================================== */

(function() {
  'use strict';

  const STORAGE_LANG = 'wr-lang';

  function getLang() { return localStorage.getItem(STORAGE_LANG) || 'en'; }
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
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = v;
        else el.innerHTML = v;
      }
    });
  }
  window.setLang = setLang;
  window.getLang = getLang;

  // ---------- SIDEBAR ----------
  function initSidebar() {
    const toggle = document.querySelector('.mobile-sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (!toggle || !sidebar) return;

    toggle.addEventListener('click', () => sidebar.classList.toggle('open'));

    // Close on link click (mobile)
    sidebar.querySelectorAll('.sidebar-link').forEach(a => {
      a.addEventListener('click', () => {
        if (window.innerWidth <= 768) sidebar.classList.remove('open');
      });
    });

    // Close on outside click (mobile)
    document.addEventListener('click', e => {
      if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
        if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
          sidebar.classList.remove('open');
        }
      }
    });
  }

  // ---------- TABS ----------
  function initTabs() {
    document.querySelectorAll('.d-tabs').forEach(tabBar => {
      const tabs = tabBar.querySelectorAll('.d-tab');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');

          const target = tab.dataset.tab;
          if (target) {
            const parent = tabBar.parentElement;
            parent.querySelectorAll('.tab-panel').forEach(p => {
              p.style.display = p.id === target ? '' : 'none';
            });
          }
        });
      });
    });
  }

  // ---------- MODALS ----------
  function initModals() {
    // Open
    document.querySelectorAll('[data-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.modal;
        const modal = document.getElementById(id);
        if (modal) modal.classList.add('open');
      });
    });

    // Close
    document.querySelectorAll('.modal-close, [data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        const overlay = btn.closest('.modal-overlay');
        if (overlay) overlay.classList.remove('open');
      });
    });

    // Click outside
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', e => {
        if (e.target === overlay) overlay.classList.remove('open');
      });
    });
  }

  // ---------- TOGGLES ----------
  function initToggles() {
    document.querySelectorAll('.toggle').forEach(t => {
      t.addEventListener('click', () => t.classList.toggle('on'));
    });
  }

  // ---------- SEARCH FILTER ----------
  function initSearch() {
    document.querySelectorAll('.d-search input').forEach(input => {
      input.addEventListener('input', () => {
        const q = input.value.toLowerCase().trim();
        const target = input.dataset.searchTarget;
        if (!target) return;
        document.querySelectorAll(target).forEach(row => {
          const text = row.textContent.toLowerCase();
          row.style.display = text.includes(q) ? '' : 'none';
        });
      });
    });
  }

  // ---------- LANG TOGGLE ----------
  function initLangToggle() {
    document.querySelectorAll('.lang-toggle').forEach(el => {
      el.addEventListener('click', () => {
        setLang(getLang() === 'en' ? 'ar' : 'en');
      });
    });
  }

  // ---------- INIT ----------
  function init() {
    applyLang(getLang());
    initSidebar();
    initTabs();
    initModals();
    initToggles();
    initSearch();
    initLangToggle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
