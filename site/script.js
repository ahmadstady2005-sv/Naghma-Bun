(function () {
  'use strict';

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Menu tabs (hot / cold) with arrow-key support
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var menuImg = document.getElementById('menu-img');
  var images = {
    'tab-hot': { src: 'assets/img/hot-espresso.jpg', alt: 'فنجان قهوة ساخنة من نغمة بن' },
    'tab-cold': { src: 'assets/img/p-cup.jpg', alt: 'كوب قهوة نغمة بن بغطاء' }
  };

  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    var img = images[tab.id];
    if (menuImg && img) { menuImg.src = img.src; menuImg.alt = img.alt; }
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      var next;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        next = tabs[(i + 1) % tabs.length];
      } else if (e.key === 'Home') { next = tabs[0]; }
      else if (e.key === 'End') { next = tabs[tabs.length - 1]; }
      if (next) { e.preventDefault(); next.focus(); select(next); }
    });
  });

  // Only one gallery video plays at a time
  var vids = document.querySelectorAll('.videos video');
  vids.forEach(function (v) {
    v.addEventListener('play', function () {
      vids.forEach(function (o) { if (o !== v) o.pause(); });
    });
  });

  // Pause the hero loop for people who prefer reduced motion
  var hero = document.querySelector('.hero video');
  if (hero && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.removeAttribute('autoplay');
    hero.pause();
    hero.setAttribute('controls', '');
  }
})();
