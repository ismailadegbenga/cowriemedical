/* Before/current/after image slider — behaviour for the `before_current_after`
   shortcode. Two draggable handles reveal three stacked images left→right as
   before | current | after. The before handle can never pass the current handle
   (before % <= current %). Safe to load more than once; each slider inits once. */
(function () {
  function initSliders() {
    document.querySelectorAll('.bca-slider:not([data-bca-ready])').forEach(function (slider) {
      slider.setAttribute('data-bca-ready', '');

      var beforeLayer  = slider.querySelector('.bca-before');
      var currentLayer = slider.querySelector('.bca-current');
      var beforeHandle  = slider.querySelector('.bca-scroller-before');
      var currentHandle = slider.querySelector('.bca-scroller-current');

      // Current split positions as fractions (0-1).
      var beforeFrac  = parseFloat(slider.getAttribute('data-bca-before'));
      var currentFrac = parseFloat(slider.getAttribute('data-bca-current'));
      if (isNaN(beforeFrac))  beforeFrac  = 0.33;
      if (isNaN(currentFrac)) currentFrac = 0.66;

      // Minimum gap between the two handles, as a fraction of the slider width —
      // one handle diameter, so they can sit adjacent but never stack on top of
      // each other (which would leave the lower one impossible to grab).
      function gap() {
        var w = slider.getBoundingClientRect().width;
        return w ? Math.min(0.5, (beforeHandle.offsetWidth || 50) / w) : 0.06;
      }

      // Apply both positions to the DOM, keeping before + gap <= current.
      function render() {
        var g = gap();
        currentFrac = Math.max(g, Math.min(1, currentFrac));
        beforeFrac  = Math.max(0, Math.min(beforeFrac, currentFrac - g));
        beforeLayer.style.width  = (beforeFrac * 100) + '%';
        currentLayer.style.width = (currentFrac * 100) + '%';
        beforeHandle.style.left  = (beforeFrac * 100) + '%';
        currentHandle.style.left = (currentFrac * 100) + '%';
      }

      function fractionFromEvent(e) {
        var rect = slider.getBoundingClientRect();
        return Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      }

      // Wire one handle. `role` is 'before' or 'current'.
      function wire(handle, role) {
        var dragging = false;

        function move(f) {
          var g = gap();
          if (role === 'before')  beforeFrac  = Math.min(f, currentFrac - g);
          else                     currentFrac = Math.max(f, beforeFrac + g);
          render();
        }

        handle.addEventListener('pointerdown', function (e) {
          dragging = true;
          handle.classList.add('bca-scrolling');
          handle.setPointerCapture(e.pointerId);
          e.preventDefault();
        });
        handle.addEventListener('pointermove', function (e) {
          if (dragging) move(fractionFromEvent(e));
        });
        handle.addEventListener('pointerup', function () {
          dragging = false;
          handle.classList.remove('bca-scrolling');
        });
        handle.addEventListener('pointercancel', function () {
          dragging = false;
          handle.classList.remove('bca-scrolling');
        });
        handle.addEventListener('keydown', function (e) {
          var f = (role === 'before' ? beforeFrac : currentFrac);
          if (e.key === 'ArrowLeft')  { move(f - 0.04); e.preventDefault(); }
          if (e.key === 'ArrowRight') { move(f + 0.04); e.preventDefault(); }
        });
      }

      wire(beforeHandle, 'before');
      wire(currentHandle, 'current');
      render();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSliders);
  } else {
    initSliders();
  }
})();
