(function () {
  'use strict';

  var cat = document.querySelector('.site-cat');
  var home = document.querySelector('[data-cat-home]');
  var narrowScreen = window.matchMedia('(max-width: 1279px)');

  if (cat && home) {
    function placeCat() {
      (narrowScreen.matches ? home : document.body).appendChild(cat);
    }
    placeCat();
    narrowScreen.addEventListener('change', placeCat);
  }

  var backToTop = document.querySelector('[data-cat-top]');
  if (!backToTop) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function updateBackToTop() {
    backToTop.hidden = window.scrollY < 400;
  }
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    var heading = document.querySelector('header h1');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  });
}());
