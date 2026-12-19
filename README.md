# Crimea, Looking West

A zoomable web viewer for a panoramic relief map of Crimea. One page, one card,
the whole sheet in deep zoom.

**Live:** `https://<user>.github.io/<repo>/`

## What the map is

An A2 print map built over about a year. West points up instead of north, and
the view bends: the flat top-down map tilts away from you toward the Kerch
Strait, so you get the close-up and the whole peninsula at the same time. The
50 km grid is square where the map lies flat and curves where it leans back,
which is how you keep track of scale.

The bend is not modelled geometry. The terrain in Blender is perfectly flat and
a custom OSL camera curves the rays instead.

Made with QGIS, Blender, Inkscape and Python.

## What this repo is

Just the viewer. The map itself is made elsewhere; what lives here is the web
version of the finished sheet and the page that shows it.

    index.html          the page
    css/style.css       one card, two colour schemes
    js/app.js           OpenSeadragon setup and the scheme switch
    tiles/              the Deep Zoom pyramid, 14 levels, 760 tiles
    assets/favicon.png  the sheet's own griffin
    vendor/             OpenSeadragon 5.0.1, vendored rather than hotlinked

## How it works

The print master is 4961 x 7016, 16-bit, Adobe RGB. It goes through an ICC
transform to sRGB and down to 8-bit, and libvips cuts a Deep Zoom pyramid from
it: 254 px tiles, 1 px overlap, JPEG. The whole pyramid is
6.7 MB, so the page stays light and only loads the tiles you are actually
looking at.

OpenSeadragon is vendored into `vendor/`, not loaded from a CDN, so no third
party can change what runs on the page. Zoom is capped at the sheet's native resolution,
because past that there is nothing left to show.

## Running it locally

It needs a server — opened as a file, the browser blocks the tile requests.

    python -m http.server 8000

Then open http://localhost:8000.

## Hosting

Static files, relative paths, no build step. Push it and turn on GitHub Pages
from the repo's Settings, serving the branch root. The `.nojekyll` file stops
Pages from running Jekyll over it.

## Credits

Map and code by Andrei Kushkin. Viewer built on
[OpenSeadragon](https://openseadragon.github.io/). Tiles cut with
[libvips](https://www.libvips.org/).
