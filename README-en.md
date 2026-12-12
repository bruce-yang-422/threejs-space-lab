<p align="center">
  <img src="solar-system-assets/logo.svg" alt="Three.js Space Lab logo" width="160">
</p>

<h1 align="center">Three.js Space Lab</h1>

<p align="center"><a href="README.md">繁體中文</a> ｜ <b>English</b></p>

<p align="center">
  <a href="https://bruce-yang-422.github.io/threejs-space-lab/"><img src="https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=githubpages&logoColor=white" alt="Live demo"></a>
  <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-0.171.0-000000?logo=threedotjs&logoColor=white" alt="Three.js 0.171.0"></a>
  <a href="https://get.webgl.org/"><img src="https://img.shields.io/badge/WebGL-required-990000?logo=webgl&logoColor=white" alt="WebGL required"></a>
  <img src="https://img.shields.io/badge/build-none-0a7bbb" alt="No build step">
  <a href="CREDITS.md"><img src="https://img.shields.io/badge/assets-CC%20BY%20%7C%20public%20domain%20%7C%20MIT-f0a020" alt="Asset licenses"></a>
  <a href="https://github.com/bruce-yang-422/threejs-space-lab/commits/main"><img src="https://img.shields.io/github/last-commit/bruce-yang-422/threejs-space-lab" alt="Last commit"></a>
  <a href="https://github.com/bruce-yang-422/threejs-space-lab"><img src="https://img.shields.io/github/repo-size/bruce-yang-422/threejs-space-lab" alt="Repo size"></a>
</p>

Explore the Solar System in 3D, right in your browser. Spin the view, zoom in on planets and their moons, flip to true scale to see just how empty space really is, and get up close with 3D models of space stations, telescopes and satellites. Built with Three.js as a plain static site: nothing to install, nothing to build.

**Try it live: <https://bruce-yang-422.github.io/threejs-space-lab/>**

> **Note:** The interface is in Traditional Chinese. Catalog entries show English names alongside the Chinese, and the image credits page is available in English and Japanese.

## Features

- **Solar System overview**: the Sun, all nine planets (Pluto is flagged as a dwarf planet) and the major moons, each orbiting at its own pace. Saturn's rings are tilted to match its axis.
- **Major moons**: 13 in all: our Moon, Jupiter's four Galilean moons, Enceladus, Rhea, Titan, Iapetus, Titania, Oberon, Triton and Charon. Each circles its parent planet, and Triton orbits backward, just like the real thing.
- **True-scale mode**: puts the Sun, planets and moons on one consistent scale for both size and distance, with planet positions computed for today's date. Small labels float over each body so you can click to jump to it.
- **Body info**: click a body and the camera locks on and follows it. The info panel shows its radius, orbital period, average temperature, a quick fact and where the texture came from. Dragging the view won't select anything by accident.
- **Sidebar catalog**: 40 entries, grouped into collapsible sections with item counts. Only one section stays open at a time. Search by English or Chinese name, or collapse the sidebar to clear the view.
- **Spacecraft**: 18 entries across space stations, orbital observatories, notable satellites, active deep-space probes, and retired spacecraft that are still out there.
- **3D models**: the ISS, Hubble, Webb, TESS, Kepler, Spitzer and Voyager 1 use official NASA GLB models, and Tiangong uses an MIT-licensed model. Models load on demand, and if one fails, a simpler built-in model takes its place. FORMOSAT-5 is modeled in-house from a public concept image.
- **Earth-orbit view**: the ISS, Tiangong, Hubble, Fermi, Landsat, Himawari-9 and GPS are shown around Earth at their real altitudes. The ISS travels along its 51.6° inclined orbit, and TESS traces its highly elliptical orbit, which swings from about 17 to 59 Earth radii.
- **Webb at L2**: Earth, the Moon and the Sun–Earth L2 point share a single scale, with markers for JWST and Earth. Jump straight to the Webb 3D model from the info panel.
- **Lagrange points**: toggle an overlay of Sun–Earth L1–L5. It turns on automatically when you view Webb's location.
- **Reference images**: Pioneer 10, Pioneer 11, Kepler, Spitzer and Vanguard 1 come with NASA reference images. FORMOSAT-5 includes an in-orbit concept image with credit.
- **Scale bar**: the bottom-right readout converts on-screen distance to real units (m, km or AU) for whichever view you're in.
- **Performance mode**: turns off bloom and shadows and drops the resolution, for laptops and older devices.
- **Credits page**: lists the source and license for every texture, photo and model. You can search it, filter by category and enlarge thumbnails, in English, Japanese or Traditional Chinese.

## Getting started

Just open the [live demo](https://bruce-yang-422.github.io/threejs-space-lab/). You'll need a browser with WebGL and access to jsDelivr, which serves Three.js 0.171.0 and the Draco decoder.

To run it locally, serve the folder over HTTP. The page uses ES modules and loads local textures and models, so opening `index.html` straight from disk (`file://`) won't work.

```bash
git clone https://github.com/bruce-yang-422/threejs-space-lab.git
cd threejs-space-lab
python -m http.server 8000
```

Then go to `http://localhost:8000/`.

The ISS model is about 65 MB, so give it a moment the first time you open it.

## Controls

On-screen labels are in Chinese; they're listed here so you can match them up.

| Action | How |
| --- | --- |
| Rotate | Drag |
| Zoom | Scroll, or use the camera distance slider (鏡頭距離) |
| Focus on something | Click a body in the scene or an entry in the sidebar |
| Search the catalog | Type in the sidebar search box |
| Hide the sidebar | Click « at the top right of the sidebar |
| Switch views | Use the buttons in the info panel to move between orbit view, L2 location and 3D model |
| Change speed | Orbit speed slider (公轉速度), 0–3× |
| Pause or resume | Press Space, or click Pause (暫停) or the Running (運行中) status button |
| Stop following | Stop tracking (解除追蹤) |
| Back to the big picture | Overview (全景) |
| Lighten the load | Performance mode (效能模式) |
| Show Lagrange points | Sun–Earth Lagrange points L1–L5 (日地拉格朗日點 L1–L5) |
| Toggle true scale | True scale switch (真實比例) |

## Scale and accuracy

- **Display scale** is the default. Planet sizes are roughly true relative to one another, but the Sun, planetary orbits and moon orbits are squeezed down so everything fits on one screen.
- **True scale** puts the radii and distances of the Sun, planets, Pluto and the moons on one scale. Planet positions come from [JPL's approximate orbital elements for 1800–2050](https://ssd.jpl.nasa.gov/planets/approx_pos.html), and Pluto uses the approximate elements from Standish and Williams.
- In true scale, the clock starts at today's date in your browser. At 1× it runs at 8 days per second and stops at the start of 2050.
- Spherical bodies use a representative radius. The Moon follows a circular orbit at its mean distance, and the L points use the circular restricted three-body approximation. That's good enough for comparing scale, but not for predicting exact transits, eclipses or mission positions.
- Moon radii, semi-major axes and periods come from JPL's [physical parameters](https://ssd.jpl.nasa.gov/sats/phys_par/) and [mean orbital elements](https://ssd.jpl.nasa.gov/sats/elem/), drawn as simple circular orbits. Apart from our Moon, moon surfaces are illustrative.
- In the Earth-orbit view, altitudes are to scale but spacecraft are enlarged so you can see them. At 1×, the ISS moves 2 minutes of orbit per second, and TESS completes a lap every 32 seconds.
- 3D models are centered and resized for display, not shown at true size. Spacecraft positions are illustrative, based on published orbital parameters rather than live tracking data.

## Project structure

| Path | What's inside |
| --- | --- |
| [index.html](index.html) | The main app: UI, body and spacecraft data, orbit math, the Three.js scene and model loading |
| [credits.html](credits.html) | Searchable, filterable credits page with zoomable thumbnails, in three languages |
| [CREDITS.md](CREDITS.md) | Plain-text version of the asset credits and licenses |
| [solar-system-assets/](solar-system-assets/) | Planet textures, spacecraft reference images and the logo |
| [solar-system-assets/models/](solar-system-assets/models/) | Spacecraft GLB models |
| [solar-system-assets/icons/](solar-system-assets/icons/) | SVG icons used in the UI |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is, without Jekyll |

## Deploying to GitHub Pages

1. In your repo, go to **Settings → Pages** and set the source to **Deploy from a branch**.
2. Pick the `main` branch and the `/ (root)` folder, then click **Save**.

Keep `index.html`, `credits.html` and `solar-system-assets/` together in the same folder layout.

## Credits and licenses

| Asset | Source | License |
| --- | --- | --- |
| Sun and planet textures | Solar System Scope | CC BY 4.0 |
| Earth and Moon textures | NASA Scientific Visualization Studio | Public domain (US) |
| Pluto texture | Stellarium | CC BY 4.0 |
| Spacecraft 3D models | NASA Science 3D Resources | Credited per NASA media guidelines |
| Tiangong 3D model | Bilawal Sidhu (gods-eye-view) | MIT |
| Spacecraft reference images | NASA / Wikimedia Commons | Public domain (US) |
| FORMOSAT-5 concept image | Tiouraren (Y.-C. Tsai) / Wikimedia Commons | CC BY-SA 4.0 |

Moons other than our own use procedurally generated textures, so no outside assets are involved. For per-file authors, source links and changes, see [CREDITS.md](CREDITS.md) or the [credits page](credits.html).

If you add or swap out an asset, update the credits in `CREDITS.md`, `credits.html` and `index.html` together, noting the original source page, author, license and any changes you made.

The code itself doesn't have a license yet.

## Feedback and contributing

Found a bug or have an idea? [Open an issue](https://github.com/bruce-yang-422/threejs-space-lab/issues). Pull requests are welcome too.

Maintained by Bruce Yang.

> This is the English version of [README.md](README.md). If you change one, please update the other to match.
