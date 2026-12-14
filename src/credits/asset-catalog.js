import { nebulae } from '../explorer/bodies/nebula-catalog.js';

export const assets = [
  ...nebulae.map(o => ({
    name: o.english, category: 'deep-sky', license: 'hubble', file: 'references/' + o.file,
    credit: `${o.credit} · <a href="${o.page}">NASA / Hubble</a> · <a href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA 媒體使用規範</a>`,
  })),
  {
    name: 'Milky Way Galaxy',
    category: 'deep-sky',
    license: 'spitzer',
    file: 'textures/milky-way-spitzer.jpg',
    credit: 'Spitzer 俯視插畫（ssc2008-10a1）。專案採用 1600 × 1600 版本，重新命名為銀盤貼圖，用於呈現旋臂與塵帶。 <a href="https://www.spitzer.caltech.edu/image/ssc2008-10a1-the-milky-way-galaxy">NASA/JPL-Caltech/R. Hurt (SSC/Caltech)</a> · <a href="https://www.spitzer.caltech.edu/page/image-use-policy">Spitzer 圖像使用條款</a>',
  },
  {
    name: 'Schwarzschild Black Hole Accretion Disk',
    category: 'deep-sky',
    license: 'ccbysa',
    file: 'references/schwarzschild-accretion-disk.jpg',
    credit:
      '史瓦西黑洞薄吸積盤的模擬影像，用於 M87* 場景的參考圖。專案採用 1920 × 1080 版本並重新命名。 <a href="https://www.nasa.gov/feature/goddard/2019/nasa-visualization-shows-a-black-hole-s-warped-world">NASA’s Goddard Space Flight Center/Jeremy Schnittman</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · <a href="https://commons.wikimedia.org/wiki/Special:Redirect/page/82619352">Wikimedia Commons 檔案頁</a>',
  },
  {
    name: 'Sun',
    category: 'solar',
    license: 'ccby',
    file: 'textures/sun-color-4k.jpg',
    credit:
      '<a href="https://www.solarsystemscope.com/textures/">Solar System Scope</a>，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。已重新命名與縮放。',
  },
  {
    name: 'Mercury',
    category: 'solar',
    license: 'ccby',
    file: 'textures/mercury-color-2k.jpg',
    credit:
      '<a href="https://www.solarsystemscope.com/textures/">Solar System Scope</a>，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。已重新命名。',
  },
  {
    name: 'Venus',
    category: 'solar',
    license: 'ccby',
    file: 'textures/venus-surface-4k.jpg',
    credit:
      '<a href="https://www.solarsystemscope.com/textures/">Solar System Scope</a>，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。已重新命名與縮放。',
  },
  {
    name: 'Earth',
    category: 'solar',
    license: 'pd',
    file: 'textures/earth-color-2k.jpg',
    credit:
      'flat_earth03.jpg，Greg Shirah／NASA GSFC，底圖 BMNG。美國公有領域。已重新命名。<a href="https://svs.gsfc.nasa.gov/3702">NASA SVS #3702</a>',
  },
  {
    name: 'Moon',
    category: 'solar',
    license: 'pd',
    file: 'textures/moon-color-4k.jpg',
    credit:
      'Moon_texture.jpg，Ernie Wright／NASA LRO。美國公有領域。已重新命名。<a href="https://commons.wikimedia.org/wiki/File:Moon_texture.jpg">Wikimedia Commons</a> · <a href="https://svs.gsfc.nasa.gov/4720">NASA CGI Moon Kit</a>',
  },
  {
    name: 'Mars',
    category: 'solar',
    license: 'ccby',
    file: 'textures/mars-color-2k.jpg',
    credit:
      '<a href="https://www.solarsystemscope.com/textures/">Solar System Scope</a>，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。已重新命名。',
  },
  {
    name: 'Jupiter',
    category: 'solar',
    license: 'ccby',
    file: 'textures/jupiter-color-4k.jpg',
    credit:
      '<a href="https://www.solarsystemscope.com/textures/">Solar System Scope</a>，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。已重新命名與縮放。',
  },
  {
    name: 'Saturn',
    category: 'solar',
    license: 'ccby',
    file: 'textures/saturn-color-4k.jpg',
    credit:
      '<a href="https://www.solarsystemscope.com/textures/">Solar System Scope</a>，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。已重新命名與縮放。',
  },
  {
    name: 'Uranus',
    category: 'solar',
    license: 'ccby',
    file: 'textures/uranus-atmosphere-1k.jpg',
    credit:
      '<a href="https://www.solarsystemscope.com/textures/">Solar System Scope</a>，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。已重新命名與縮放。',
  },
  {
    name: 'Neptune',
    category: 'solar',
    license: 'ccby',
    file: 'textures/neptune-atmosphere-1k.jpg',
    credit:
      '<a href="https://www.solarsystemscope.com/textures/">Solar System Scope</a>，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。已重新命名與縮放。',
  },
  {
    name: 'Pluto',
    category: 'solar',
    license: 'ccby',
    file: 'textures/pluto-color-512.png',
    credit:
      'Kexitt 繪製、Oleg Pluton（Helleformer）後製，取自 Stellarium，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。已重新命名。<a href="https://github.com/Stellarium/stellarium/blob/master/textures/pluto.png">原始貼圖</a> · <a href="https://github.com/Stellarium/stellarium/blob/master/CREDITS.md">Stellarium CREDITS</a>',
  },
  {
    name: 'International Space Station (ISS)',
    category: 'stations',
    license: 'pd',
    file: 'references/iss-reference-6k.jpg',
    credit:
      '<a href="https://commons.wikimedia.org/wiki/File:The_station_pictured_from_the_SpaceX_Crew_Dragon_5_(cropped).jpg">NASA／Wikimedia Commons</a>。美國公有領域。採用裁切版本，另有重新命名與縮放。',
  },
  {
    name: 'International Space Station (ISS)',
    category: 'stations',
    license: 'pd',
    file: 'models/iss-nasa.glb',
    credit:
      'NASA／JSC／IGOAL 提供的國際太空站 3D 模型。檔案已重新命名，展示時置中與縮放。<a href="https://science.nasa.gov/3d-resources/international-space-station-iss-d-igoal/">NASA 模型來源</a> · <a href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA 媒體使用規範</a>',
  },
  {
    name: 'Tiangong Space Station',
    category: 'stations',
    license: 'mit',
    file: 'models/tiangong.glb',
    credit:
      'Bilawal Sidhu（God\'s Eye View）以原創腳本生成的天宮空間站 T 字構型 3D 模型，<a href="https://github.com/bilawalsidhu/gods-eye-view/blob/main/LICENSE">MIT License</a>（Copyright (c) 2026 Bilawal Sidhu）。保留原檔名。<a href="https://github.com/bilawalsidhu/gods-eye-view/blob/main/public/models/tiangong.glb">原始模型</a> · <a href="https://github.com/bilawalsidhu/gods-eye-view/blob/main/DATA_SOURCES.md">授權說明</a>',
  },
  {
    name: 'Hubble Space Telescope (HST)',
    category: 'telescopes',
    license: 'pd',
    file: 'references/hubble-reference.jpg',
    credit:
      'Ruffnax（STS-125 機組），NASA 影像編號 S125-E-011848。公有領域。<a href="https://commons.wikimedia.org/wiki/File:HST-SM4.jpeg">Wikimedia Commons 檔案頁</a> · <a href="https://catalog.archives.gov/OpaAPI/media/23486741/content/stillpix/255-sts/STS125/STS125_ESC_JPG/255-STS-s125e011848.jpg">美國國家檔案館原圖</a>',
  },
  {
    name: 'Hubble Space Telescope (HST)',
    category: 'telescopes',
    license: 'pd',
    file: 'models/hubble-nasa.glb',
    credit:
      'NASA 發布的哈伯望遠鏡模型。已重新命名。<a href="https://science.nasa.gov/resource/hubble-space-telescope-3d-model/">NASA 模型來源</a> · <a href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA 媒體使用規範</a>',
  },
  {
    name: 'James Webb Space Telescope (JWST)',
    category: 'telescopes',
    license: 'pd',
    file: 'references/JWST_spacecraft_model_2.png',
    credit:
      'NASA 製作的太空船模型圖，美國公有領域。保留原檔名。<a href="https://science.nasa.gov/multimedia/spacecraft-icons/">NASA 太空船圖庫</a> · <a href="https://commons.wikimedia.org/wiki/File:JWST_spacecraft_model_2.png">Wikimedia Commons 檔案頁</a>',
  },
  {
    name: 'James Webb Space Telescope (JWST)',
    category: 'telescopes',
    license: 'pd',
    file: 'models/jwst-nasa.glb',
    credit:
      'NASA 發布的韋伯望遠鏡 3D 模型。檔案已重新命名，網站載入時會置中並調整展示尺寸。<a href="https://science.nasa.gov/3d-resources/james-webb-space-telescope-b/">NASA 模型來源</a> · <a href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA 媒體使用規範</a>',
  },
  {
    name: 'Transiting Exoplanet Survey Satellite (TESS)',
    category: 'telescopes',
    license: 'pd',
    file: 'models/tess-nasa.glb',
    credit:
      'NASA／Matthew J. Garcia 提供的 TESS 3D 模型。檔案已重新命名，展示時置中與縮放。<a href="https://science.nasa.gov/3d-resources/transiting-exoplanet-survey-satellite-tess-b/">NASA 模型來源</a> · <a href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA 媒體使用規範</a>',
  },
  {
    name: 'Kepler Space Telescope',
    category: 'telescopes',
    license: 'pd',
    file: 'references/Kepler_Space_Telescope_spacecraft_model_1.png',
    credit:
      'NASA 製作的太空船模型圖，美國公有領域。保留原檔名。<a href="https://science.nasa.gov/multimedia/spacecraft-icons/">NASA 太空船圖庫</a> · <a href="https://commons.wikimedia.org/wiki/File:Kepler_Space_Telescope_spacecraft_model_1.png">Wikimedia Commons 檔案頁</a>',
  },
  {
    name: 'Kepler Space Telescope',
    category: 'telescopes',
    license: 'pd',
    file: 'models/kepler-nasa.glb',
    credit:
      'NASA／Brian E. Kumanchik、Christian A. Lopez 提供的克卜勒 3D 模型。檔案已重新命名，展示時置中與縮放。<a href="https://science.nasa.gov/3d-resources/kepler-a/">NASA 模型來源</a> · <a href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA 媒體使用規範</a>',
  },
  {
    name: 'Spitzer Space Telescope',
    category: 'telescopes',
    license: 'pd',
    file: 'references/Spitzer_spacecraft_model.png',
    credit:
      'NASA 製作的太空船模型圖，美國公有領域。保留原檔名。<a href="https://science.nasa.gov/multimedia/spacecraft-icons/">NASA 太空船圖庫</a> · <a href="https://commons.wikimedia.org/wiki/File:Spitzer_spacecraft_model.png">Wikimedia Commons 檔案頁</a>',
  },
  {
    name: 'Spitzer Space Telescope',
    category: 'telescopes',
    license: 'pd',
    file: 'models/spitzer-nasa.glb',
    credit:
      'NASA／VTAD 提供的史匹哲 3D 模型。檔案已重新命名，展示時置中與縮放。<a href="https://science.nasa.gov/resource/spitzer-space-telescope-3d-model/">NASA 模型來源</a> · <a href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA 媒體使用規範</a>',
  },
  {
    name: 'FORMOSAT-5',
    category: 'probes',
    license: 'ccbysa',
    file: 'references/FORMOSAT-5_in_orbit_(artist_concept).png',
    credit:
      '福爾摩沙衛星五號的在軌概念圖，由 Tiouraren（Y.-C. Tsai）創作。<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>。<a href="https://commons.wikimedia.org/wiki/File:FORMOSAT-5_in_orbit_(artist_concept).png">Wikimedia Commons 檔案頁</a>',
  },
  {
    name: 'Voyager 1',
    category: 'probes',
    license: 'pd',
    file: 'models/voyager-1-nasa.glb',
    credit:
      'NASA／Michael D. Carbajal 提供的航海家一號 3D 模型（B 版）。檔案已重新命名，展示時置中與縮放。<a href="https://science.nasa.gov/3d-resources/voyager-probe-b/">NASA 模型來源</a> · <a href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA 媒體使用規範</a>',
  },
  {
    name: 'Pioneer 10',
    category: 'probes',
    license: 'pd',
    file: 'references/Pioneer_10_Construction.jpg',
    credit:
      'NASA 歷史照片，1971 年 12 月先鋒十號於組裝最後階段，美國公有領域。保留原檔名。<a href="https://commons.wikimedia.org/wiki/File:Pioneer_10_Construction.jpg">Wikimedia Commons 檔案頁</a>',
  },
  {
    name: 'Pioneer 11',
    category: 'probes',
    license: 'pd',
    file: 'references/Pioneer_11_prior_to_launch.jpg',
    credit:
      'NASA 歷史照片，1973 年 4 月發射前待裝整流罩的先鋒十一號，美國公有領域。保留原檔名。<a href="https://commons.wikimedia.org/wiki/File:Pioneer_11_prior_to_launch.jpg">Wikimedia Commons 檔案頁</a>',
  },
  {
    name: 'Vanguard 1',
    category: 'probes',
    license: 'pd',
    file: 'references/Vanguard_1.jpg',
    credit:
      'NASA／美國國家太空科學資料中心（NSSDC）先鋒一號衛星照片，美國公有領域。保留原檔名。<a href="https://commons.wikimedia.org/wiki/File:Vanguard_1.jpg">Wikimedia Commons 檔案頁</a>',
  },
];
