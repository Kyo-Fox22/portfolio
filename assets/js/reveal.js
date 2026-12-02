// Fade-in on scroll for the inner pages (Interests, Skills, Education, Portfolio, CV).
// Any element with the attribute data-reveal fades in the first time it scrolls into view.
// Elements that enter together (for example a row of boxes) come in one after another.
// Visitors who turned on "reduce motion" in their device settings, or whose browser is too old,
// simply see everything at once.
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  // Hides the marked elements (see "fade-in on scroll" in style.css) only when this script runs,
  // so the page never stays blank if the script fails to load.
  document.documentElement.classList.add('reveal-js');

  var STAGGER_MS = 80;  // delay between elements that appear at the same moment
  var MAX_STEPS = 6;    // never wait longer than 6 x 80 ms

  function start() {
    var observer = new IntersectionObserver(function (entries) {
      var step = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.style.transitionDelay = Math.min(step, MAX_STEPS) * STAGGER_MS + 'ms';
        el.classList.add('is-visible');
        observer.unobserve(el);
        step += 1;
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });

    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      observer.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
