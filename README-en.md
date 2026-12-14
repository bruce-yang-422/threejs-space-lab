<p align="center">
  <img src="assets/logo.svg" alt="Three.js Space Lab logo" width="160">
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
- **Traversable wormhole (theoretical simulation)** — Under Other, orbit an Ellis wormhole, switch between its two synthetic skies and vary its throat radius. The panel shows the radial tension required by the model. No astrophysical wormhole has been confirmed.
- **Milky Way** — The [Spitzer illustration](https://www.spitzer.caltech.edu/image/ssc2008-10a1-the-milky-way-galaxy) traces the bar and dusty arms of the Galaxy. Tilt the disk to see its thickness and central bulge. Find the marked Solar System on the Orion Spur, about 8.3 kpc from the centre. Disk tracers sample the SDSS double-exponential density and orbit differentially. The central bulge uses a triaxial approximation based on VVV. The illustrated arms follow the bar as a display assumption. At 1×, one second advances five million years. [NASA](https://science.nasa.gov/solar-system/solar-system-facts/) · [GRAVITY](https://doi.org/10.1051/0004-6361/202040208)
- Under Milky Way, select Big Dipper for the view from the Solar System, a side view, star names, connecting lines and distances. Select a star in the sky or sidebar to orbit its photosphere and inspect its radius and effective temperature. [Hipparcos I/311](https://vizier.cds.unistra.fr/viz-bin/VizieR?-source=I/311/hip2)
- Open Milky Way → Zodiac Constellations (黃道十二星座) to explore twelve sky charts from the Solar System. The dashed-line switch is shared with the Big Dipper and keeps your choice as you switch charts. Select a star to orbit its surface or a teal ring to inspect a Hubble nebula image. The HYG bright-star background changes direction and apparent brightness with the observing position. Coverage is limited to the catalog sample.
- **M87* and its surroundings**: Open Other to explore the core of Messier 87. EHT 2017 measurements set the mass, distance and physical scale. The observed emission ring spans 42 ± 3 microarcseconds. The model assumes a non-spinning black hole and a thin disk aligned with the jet. At 1×, one second advances three simulated days. Open the inset to inspect 41 historical HST nova positions and their projected separations. Stars in the close-up background are decorative. [EHT observations](https://doi.org/10.3847/2041-8213/ab0ec7) · [Shara et al., Table 3](https://arxiv.org/pdf/1602.00758#page=56)
- **Sidebar catalog**: 44 entries, grouped into collapsible sections with item counts. Only one section stays open at a time. Search by English or Chinese name, or collapse the sidebar to clear the view.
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

```text
threejs-space-lab/
├── index.html
├── credits.html
├── styles/
│   ├── explorer.css
│   └── credits.css
├── src/
│   ├── credits/
│   │   ├── asset-catalog.js
│   │   ├── cards.js
│   │   ├── main.js
│   │   └── translations.js
│   └── explorer/
│       ├── bodies/
│       │   ├── m87-observations.js
│       │   ├── milky-way.js
│       │   ├── black-hole.js
│       │   ├── body-catalog.js
│       │   ├── materials.js
│       │   ├── natural-satellites.js
│       │   ├── orbital-math.js
│       │   └── solar-system.js
│       ├── missions/
│       │   ├── earth-orbit.js
│       │   ├── exhibit.js
│       │   ├── mission-catalog.js
│       │   ├── mission-views.js
│       │   ├── model-loader.js
│       │   └── spacecraft-models.js
│       ├── lagrange.js
│       ├── m87-sky.js
│       ├── main.js
│       ├── renderer.js
│       ├── sidebar.js
│       ├── true-scale.js
│       └── view-state.js
├── assets/
│   ├── textures/
│   ├── references/
│   ├── models/
│   ├── icons/
│   └── logo.svg
├── CREDITS.md
├── README.md
├── README-en.md
└── .nojekyll
```

- [The explorer](index.html) loads `styles/explorer.css` and [the explorer entry point](src/explorer/main.js), which connects the camera, controls and animation loop. [The sidebar](src/explorer/sidebar.js) handles search and drawer controls independently. Edit [body-catalog.js](src/explorer/bodies/body-catalog.js) for body data, [orbital-math.js](src/explorer/bodies/orbital-math.js) for orbital calculations and [true-scale.js](src/explorer/true-scale.js) for scale switching.
- [mission-views.js](src/explorer/missions/mission-views.js) handles spacecraft selection and switches between orbit and close-up views. It uses [model-loader.js](src/explorer/missions/model-loader.js) to load GLBs from `assets/models/`.
- [The credits page](credits.html) loads `styles/credits.css` and [the credits entry point](src/credits/main.js). [cards.js](src/credits/cards.js) renders [the asset catalog](src/credits/asset-catalog.js). [translations.js](src/credits/translations.js) holds translated names, interface labels and attribution text.

## Deploying to GitHub Pages

1. In your repo, go to **Settings → Pages** and set the source to **Deploy from a branch**.
2. Pick the `main` branch and the `/ (root)` folder, then click **Save**.

Publish both HTML pages together with `src/`, `styles/` and `assets/` using the layout above.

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

When adding or replacing assets, update `CREDITS.md`, `src/credits/asset-catalog.js` and the corresponding translations. Explorer texture attributions live in `body-catalog.js`. Spacecraft sources are in `mission-catalog.js` or the relevant mission view.

The code itself doesn't have a license yet.

## Feedback and contributing

Found a bug or have an idea? [Open an issue](https://github.com/bruce-yang-422/threejs-space-lab/issues). Pull requests are welcome too.

Maintained by Bruce Yang.

> This is the English version of [README.md](README.md). If you change one, please update the other to match.
