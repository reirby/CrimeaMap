/* Crimea, Looking West — the viewer and the colour scheme switch. */

(function () {
  'use strict';

  /* ---- the map -------------------------------------------------------- */

  if (window.OpenSeadragon) {
    window.viewer = OpenSeadragon({
      element: document.getElementById('viewer'),
      tileSources: 'tiles/crimea-en-poi.dzi',

      // every control on the map is ours — see #mapctl below
      showNavigationControl: false,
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

      animationTime: 0.6,
      springStiffness: 7.0
    });

    wireControls(window.viewer);
  }

  /* ---- the controls ---------------------------------------------------- */

  function wireControls(viewer) {
    var panel = document.getElementById('mapctl');
    var inBtn = document.getElementById('zoomIn');
    var outBtn = document.getElementById('zoomOut');
    var homeBtn = document.getElementById('zoomHome');
    var fullBtn = document.getElementById('fullPage');

    var STEP = 1.6;

    function zoom(factor) {
      var vp = viewer.viewport;
      vp.zoomBy(factor);
      vp.applyConstraints();
    }

    inBtn.addEventListener('click', function () { zoom(STEP); });
    outBtn.addEventListener('click', function () { zoom(1 / STEP); });
    homeBtn.addEventListener('click', function () { viewer.viewport.goHome(); });

    fullBtn.addEventListener('click', function () {
      viewer.setFullPage(!viewer.isFullPage());
    });

    /* OSD's full-page mode reparents the viewer to the body, so the controls
       have to travel with it and come back afterwards. */
    var home = panel.parentNode;

    viewer.addHandler('full-page', function (e) {
      document.body.classList.toggle('fullpage', e.fullPage);
      (e.fullPage ? viewer.element : home).appendChild(panel);
      fullBtn.setAttribute('aria-label', e.fullPage ? 'Exit full page' : 'Full page');
    });

    /* grey out a zoom button once the viewer will not go further that way */
    function refresh() {
      var vp = viewer.viewport;
      inBtn.disabled = vp.getZoom() >= vp.getMaxZoom() - 1e-6;
      outBtn.disabled = vp.getZoom() <= vp.getMinZoom() + 1e-6;
    }

    viewer.addHandler('open', function () { panel.hidden = false; refresh(); });
    viewer.addHandler('zoom', refresh);
    viewer.addHandler('animation-finish', refresh);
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
