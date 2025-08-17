/*!
 * Webflow CMS Sticky List v1.0.0
 * https://github.com/crystalthedeveloper/webflow-cms-sticky-list
 * MIT License
 */
(function () {
  var ready = function (fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  };

  function toNum(v, fallback) {
    var n = parseFloat(v);
    return isFinite(n) ? n : fallback;
  }

  function applyToList(list) {
    var base = toNum(list.dataset.baseOffset, 8);
    var bp = toNum(list.dataset.mobileBreakpoint, 768);
    var stepDesktop = toNum(list.dataset.offsetStep, 1.5);
    var stepMobile = toNum(list.dataset.mobileStep, (list.dataset.offsetStep ? stepDesktop : 1.1));
    var step = (window.innerWidth < bp) ? stepMobile : stepDesktop;

    var items = list.querySelectorAll('.sticky_item');
    items.forEach(function (item, i) {
      var topVal = base + (i * step);
      item.style.top = 'calc(' + topVal.toFixed(3) + '%)';
    });
  }

  function init() {
    document.querySelectorAll('[class^="sticky_list"]').forEach(applyToList);
  }

  ready(init);

  // Recalculate on resize/orientation change
  var t;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(init, 150);
  });
})();