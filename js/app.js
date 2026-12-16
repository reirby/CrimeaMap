/* Crimea, Looking West — the viewer and the colour scheme switch. */

(function () {
  'use strict';

  /* ---- the map -------------------------------------------------------- */

  if (window.OpenSeadragon) {
    window.viewer = OpenSeadragon({
      element: document.getElementById('viewer'),
      prefixUrl: 'https://cdn.jsdelivr.net/npm/openseadragon@5/build/openseadragon/images/',
      tileSources: 'tiles/crimea-en-poi.dzi',

      showNavigationControl: true,
      showFullPageControl: true,
      showHomeControl: true,
      showZoomControl: true,
      showRotationControl: false,
      navigatorPosition: 'NONE',

      // one step past 1:1, so the deepest zoom is a close look rather than a
      // hard stop. There is no detail past native — this is upscaling.
      maxZoomPixelRatio: 2.0,
      minZoomImageRatio: 0.85,
      visibilityRatio: 1.0,
      constrainDuringPan: true,
      homeFillsViewer: false,

      gestureSettingsTouch: { pinchToZoom: true, flickEnabled: true },
      gestureSettingsMouse: { clickToZoom: false, dblClickToZoom: true },

      showNavigationControlOnlyWhenHovering: false,
      animationTime: 0.6,
      springStiffness: 7.0
    });
  }

  /* ---- colour scheme: follows the browser until the switch is used,
          then the choice sticks ---------------------------------------- */

  var themeBtn = document.getElementById('themeBtn');
  var root = document.documentElement;

  function systemIsDark() {
    return window.matchMedia &&
           window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function currentIsDark() {
    var set = root.getAttribute('data-theme');
    return set ? set === 'dark' : systemIsDark();
  }

  themeBtn.addEventListener('click', function () {
    var next = currentIsDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();
