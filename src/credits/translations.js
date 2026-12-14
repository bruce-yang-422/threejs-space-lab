export const names = {
  'Crab Nebula': ['蟹狀星雲', 'かに星雲'],
  'Helix Nebula': ['螺旋星雲', 'らせん星雲'],
  'Lagoon Nebula': ['礁湖星雲', '干潟星雲'],
  'Milky Way Galaxy': ['銀河系', '天の川銀河'],
  'Schwarzschild Black Hole Accretion Disk': ['史瓦西黑洞吸積盤', 'シュワルツシルト・ブラックホールの降着円盤'],
  'Voyager 1': ['航海家一號', 'ボイジャー1号'],
  'Transiting Exoplanet Survey Satellite (TESS)': ['凌日系外行星巡天衛星', 'トランジット系外惑星探索衛星'],
  'FORMOSAT-5': ['福爾摩沙衛星五號', 'フォルモサット5号'],
  Sun: ['太陽', '太陽'],
  Venus: ['金星', '金星'],
  Jupiter: ['木星', '木星'],
  Saturn: ['土星', '土星'],
  Uranus: ['天王星', '天王星'],
  Neptune: ['海王星', '海王星'],
  'International Space Station (ISS)': ['國際太空站（ISS）', '国際宇宙ステーション（ISS）'],
  Mercury: ['水星', '水星'],
  Earth: ['地球', '地球'],
  Moon: ['月球', '月'],
  Mars: ['火星', '火星'],
  Pluto: ['冥王星', '冥王星'],
  'Hubble Space Telescope (HST)': ['哈伯太空望遠鏡（HST）', 'ハッブル宇宙望遠鏡（HST）'],
  'James Webb Space Telescope (JWST)': [
    '詹姆斯・韋伯太空望遠鏡（JWST）',
    'ジェイムズ・ウェッブ宇宙望遠鏡（JWST）',
  ],
  'Pioneer 10': ['先鋒十號', 'パイオニア10号'],
  'Pioneer 11': ['先鋒十一號', 'パイオニア11号'],
  'Kepler Space Telescope': ['克卜勒太空望遠鏡', 'ケプラー宇宙望遠鏡'],
  'Spitzer Space Telescope': ['史匹哲太空望遠鏡', 'スピッツァー宇宙望遠鏡'],
  'Vanguard 1': ['先鋒一號衛星', 'ヴァンガード1号'],
  'Tiangong Space Station': ['天宮太空站', '天宮宇宙ステーション'],
};

export const categories = [
  {
    id: 'solar',
    icon: './assets/icons/solar-system.svg',
    code: 'SOLAR SYSTEM',
    titles: { 'zh-Hant': '太陽系天體貼圖', en: 'Solar System Textures', ja: '太陽系天体テクスチャ' },
  },
  {
    id: 'stations',
    icon: './assets/icons/space-station.svg',
    code: 'ORBITAL STATIONS',
    titles: { 'zh-Hant': '太空站', en: 'Space Stations', ja: '宇宙ステーション' },
  },
  {
    id: 'telescopes',
    icon: './assets/icons/space-telescope.svg',
    code: 'SPACE TELESCOPES',
    titles: { 'zh-Hant': '太空望遠鏡', en: 'Space Telescopes', ja: '宇宙望遠鏡' },
  },
  {
    id: 'probes',
    icon: './assets/icons/deep-space-probe.svg',
    code: 'SATELLITES & PROBES',
    titles: { 'zh-Hant': '衛星與深空探測器', en: 'Satellites & Deep Space Probes', ja: '衛星・深宇宙探査機' },
  },
  {
    id: 'deep-sky',
    icon: './assets/icons/hero-orbit.svg',
    code: 'DEEP SKY',
    titles: { 'zh-Hant': '深空影像', en: 'Deep Sky Images', ja: '深宇宙の画像' },
  },
];

export const licenseMeta = {
  hubble: { cls: 'badge-ccby', labels: { 'zh-Hant': 'NASA 媒體使用規範', en: 'NASA Media Guidelines', ja: 'NASA メディア利用規定' } },
  spitzer: { cls: 'badge-ccby', labels: { 'zh-Hant': 'Spitzer 圖像使用條款', en: 'Spitzer Image Use Policy', ja: 'Spitzer 画像利用規定' } },
  pd: {
    cls: 'badge-pd',
    labels: { 'zh-Hant': '美國公有領域', en: 'Public Domain', ja: 'パブリックドメイン' },
  },
  ccby: { cls: 'badge-ccby', labels: { 'zh-Hant': 'CC BY 4.0', en: 'CC BY 4.0', ja: 'CC BY 4.0' } },
  ccbysa: {
    cls: 'badge-ccbysa',
    labels: { 'zh-Hant': 'CC BY-SA 4.0', en: 'CC BY-SA 4.0', ja: 'CC BY-SA 4.0' },
  },
  mit: { cls: 'badge-mit', labels: { 'zh-Hant': 'MIT 授權', en: 'MIT License', ja: 'MIT ライセンス' } },
};

export const uiText = {
  'zh-Hant': {
    heading: '素材來源與授權',
    back: '返回太空探索實驗室',
    languageLabel: '頁面語言',
    viewImage: '放大預覽',
    downloadModel: '下載 3D 模型',
    siteName: '太空探索實驗室',
    eyebrow: 'THREE.JS SPACE LAB · 開放授權素材檔案庫',
    sub: '每項素材均列出作者、來源與使用條款。點擊縮圖可放大預覽，點擊 3D 模型標籤可下載原檔。',
    statFiles: '項已驗證素材檔',
    statSubjects: '個天體與任務條目',
    statModels: '組 3D GLB 模型',
    tabAll: '全部',
    tab3d: '僅看 3D 模型',
    searchPlaceholder: '搜尋天體、載具、檔名或授權…',
    empty: '找不到符合條件的素材，請嘗試其他關鍵字或切換分類。',
    footer: '素材清單更新日期',
    mdLink: '查看 Markdown 版清單（CREDITS.md）',
    openRaw: '開啟原圖',
    close: '關閉',
    zoomHint: '放大',
  },
  en: {
    heading: 'Image & 3D Asset Credits',
    back: 'Back to Three.js Space Lab',
    languageLabel: 'Page language',
    viewImage: 'Preview image',
    downloadModel: 'Download 3D model',
    siteName: 'Three.js Space Lab',
    eyebrow: 'THREE.JS SPACE LAB · OPEN ASSET ARCHIVE',
    sub: 'Each asset lists its creator, source and terms of use. Click thumbnails to zoom, or click GLB pills to download.',
    statFiles: 'verified asset files',
    statSubjects: 'celestial & mission entries',
    statModels: '3D GLB models',
    tabAll: 'All',
    tab3d: '3D Models Only',
    searchPlaceholder: 'Search bodies, spacecraft, files, licenses…',
    empty: 'No matching assets found. Try another keyword or category.',
    footer: 'Asset list updated',
    mdLink: 'View Markdown list (CREDITS.md)',
    openRaw: 'Open original',
    close: 'Close',
    zoomHint: 'Zoom',
  },
  ja: {
    heading: '素材の出典とライセンス',
    back: 'Three.js Space Lab に戻る',
    languageLabel: '表示言語',
    viewImage: '画像を拡大表示',
    downloadModel: '3D モデルをダウンロード',
    siteName: 'Three.js Space Lab',
    eyebrow: 'THREE.JS SPACE LAB · オープン素材アーカイブ',
    sub: '各素材の作者、出典、利用条件を掲載しています。サムネイルをクリックすると拡大表示できます。',
    statFiles: '件の検証済み素材ファイル',
    statSubjects: '件の天体・ミッション項目',
    statModels: '件の 3D GLB モデル',
    tabAll: 'すべて',
    tab3d: '3D モデルのみ',
    searchPlaceholder: '天体・宇宙機・ファイル名・ライセンスを検索…',
    empty: '条件に一致する素材が見つかりませんでした。別のキーワードやカテゴリをお試しください。',
    footer: '素材一覧の更新日',
    mdLink: 'Markdown 版リストを見る（CREDITS.md）',
    openRaw: '元の画像を開く',
    close: '閉じる',
    zoomHint: '拡大',
  },
};

export const creditTranslations = new Map([
  ['Spitzer 俯視插畫（ssc2008-10a1）。專案採用 1600 × 1600 版本，重新命名為銀盤貼圖，用於呈現旋臂與塵帶。 ', ['Face-on Spitzer illustration (ssc2008-10a1). The renamed 1600 × 1600 image provides the spiral-arm and dust-lane texture. ', 'Spitzer による銀河系の俯瞰図（ssc2008-10a1）。1600 × 1600 版のファイル名を変更して銀河円盤に貼り、渦状腕とダストレーンの模様を表現。 ']],
  ['Spitzer 圖像使用條款', ['Spitzer Image Use Policy', 'Spitzer 画像利用規定']],
  ['史瓦西黑洞薄吸積盤的模擬影像，用於 M87* 場景的參考圖。專案採用 1920 × 1080 版本並重新命名。 ', ['Simulation of a thin accretion disk around a Schwarzschild black hole. The M87* scene uses the renamed 1920 × 1080 image as a reference. ', 'シュワルツシルト・ブラックホールを囲む薄い降着円盤のシミュレーション画像。1920 × 1080 版のファイル名を変更し、M87* の参考図として使用。 ']],
  [
    'NASA／Michael D. Carbajal 提供的航海家一號 3D 模型（B 版）。檔案已重新命名，展示時置中與縮放。',
    [
      'Voyager 1 3D model (version B) by NASA / Michael D. Carbajal. Renamed, then centered and scaled for display. ',
      'NASA／Michael D. Carbajal 提供のボイジャー1号の3Dモデル（B版）。ファイル名を変更し、表示時に位置とサイズを調整。',
    ],
  ],
  [
    'NASA／Brian E. Kumanchik、Christian A. Lopez 提供的克卜勒 3D 模型。檔案已重新命名，展示時置中與縮放。',
    [
      'Kepler 3D model by NASA / Brian E. Kumanchik and Christian A. Lopez. Renamed, then centered and scaled for display. ',
      'NASA／Brian E. Kumanchik、Christian A. Lopez によるケプラー3Dモデル。ファイル名を変更し、表示時に位置とサイズを調整。',
    ],
  ],
  [
    'NASA／VTAD 提供的史匹哲 3D 模型。檔案已重新命名，展示時置中與縮放。',
    [
      'Spitzer 3D model by NASA / VTAD. Renamed, then centered and scaled for display. ',
      'NASA／VTAD 提供のスピッツァー3Dモデル。ファイル名を変更し、表示時に位置とサイズを調整。',
    ],
  ],
  [
    'NASA／JSC／IGOAL 提供的國際太空站 3D 模型。檔案已重新命名，展示時置中與縮放。',
    [
      'ISS 3D model provided by NASA / JSC / IGOAL. Renamed, then centered and scaled for display. ',
      'NASA／JSC／IGOAL 提供の国際宇宙ステーション3Dモデル。ファイル名を変更し、表示時に位置とサイズを調整。',
    ],
  ],
  [
    'NASA／Matthew J. Garcia 提供的 TESS 3D 模型。檔案已重新命名，展示時置中與縮放。',
    [
      'TESS 3D model provided by NASA / Matthew J. Garcia. Renamed, then centered and scaled for display. ',
      'NASA／Matthew J. Garcia 提供のTESS 3Dモデル。ファイル名を変更し、表示時に位置とサイズを調整。',
    ],
  ],
  [
    'NASA 發布的哈伯望遠鏡模型。已重新命名。',
    [
      'Hubble model published by NASA. The file was renamed. ',
      'NASA が公開したハッブル望遠鏡のモデル。ファイル名を変更しました。',
    ],
  ],
  [
    'NASA 發布的韋伯望遠鏡 3D 模型。檔案已重新命名，網站載入時會置中並調整展示尺寸。',
    [
      'Webb 3D model published by NASA. The file was renamed, and the site centers and scales it for display. ',
      'NASA が公開したウェッブ望遠鏡の3Dモデル。ファイル名を変更し、サイト上で表示位置とサイズを調整しています。',
    ],
  ],
  ['NASA 模型來源', ['NASA model source', 'NASA モデルの出典']],
  ['NASA 媒體使用規範', ['NASA media usage guidelines', 'NASA メディア利用ガイドライン']],
  [
    '福爾摩沙衛星五號的在軌概念圖，由 Tiouraren（Y.-C. Tsai）創作。',
    [
      'Artist’s concept of FORMOSAT-5 in orbit, created by Tiouraren (Y.-C. Tsai). ',
      'フォルモサット5号の軌道上の想像図。作者は Tiouraren（Y.-C. Tsai）。',
    ],
  ],
  ['。', ['. ', '。']],
  ['，', [', ', '、']],
  ['。已重新命名與縮放。', ['. Renamed and resized.', '。ファイル名と画像サイズを変更。']],
  ['。已重新命名。', ['. Renamed. ', '。ファイル名を変更。']],
  [
    '。美國公有領域。採用裁切版本，另有重新命名與縮放。',
    [
      '. Public domain in the United States. Uses the cropped version, renamed and resized.',
      '。米国でパブリックドメイン。トリミング版を使用し、ファイル名と画像サイズを変更。',
    ],
  ],
  [
    'flat_earth03.jpg，Greg Shirah／NASA GSFC，底圖 BMNG。美國公有領域。已重新命名。',
    [
      'flat_earth03.jpg by Greg Shirah / NASA GSFC, based on BMNG imagery. Public domain in the United States. Renamed. ',
      'flat_earth03.jpg、Greg Shirah／NASA GSFC。背景画像はBMNG。米国でパブリックドメイン。ファイル名を変更。',
    ],
  ],
  [
    'Moon_texture.jpg，Ernie Wright／NASA LRO。美國公有領域。已重新命名。',
    [
      'Moon_texture.jpg by Ernie Wright / NASA LRO. Public domain in the United States. Renamed. ',
      'Moon_texture.jpg、Ernie Wright／NASA LRO。米国でパブリックドメイン。ファイル名を変更。',
    ],
  ],
  [
    'Kexitt 繪製、Oleg Pluton（Helleformer）後製，取自 Stellarium，',
    [
      'Artwork by Kexitt, edited by Oleg Pluton (Helleformer), from Stellarium. ',
      'Kexitt が制作、Oleg Pluton（Helleformer）が編集。Stellarium より。',
    ],
  ],
  ['原始貼圖', ['Original texture', '元のテクスチャ']],
  [
    'Ruffnax（STS-125 機組），NASA 影像編號 S125-E-011848。公有領域。',
    [
      'Ruffnax (STS-125 crew), NASA image S125-E-011848. Public domain. ',
      'Ruffnax（STS-125 の乗組員）、NASA 画像番号 S125-E-011848。パブリックドメイン。',
    ],
  ],
  ['Wikimedia Commons 檔案頁', ['Wikimedia Commons file page', 'ウィキメディア・コモンズのファイルページ']],
  ['美國國家檔案館原圖', ['Original at the U.S. National Archives', '米国国立公文書館の原画像']],
  [
    'NASA 製作的太空船模型圖，美國公有領域。保留原檔名。',
    [
      'Spacecraft model illustration by NASA. Public domain in the United States. Original filename retained. ',
      'NASA 制作の宇宙機モデル画像。米国でパブリックドメイン。元のファイル名を使用。',
    ],
  ],
  ['NASA 太空船圖庫', ['NASA spacecraft image gallery', 'NASA 宇宙機画像ギャラリー']],
  [
    'NASA 歷史照片，1971 年 12 月先鋒十號於組裝最後階段，美國公有領域。保留原檔名。',
    [
      'Historical NASA photograph of Pioneer 10 in final construction (December 1971). Public domain in the United States. Original filename retained. ',
      '1971年12月の最終組立段階におけるパイオニア10号の NASA 記録写真。米国でパブリックドメイン。元のファイル名を使用。',
    ],
  ],
  [
    'NASA 歷史照片，1973 年 4 月發射前待裝整流罩的先鋒十一號，美國公有領域。保留原檔名。',
    [
      'Historical NASA photograph of Pioneer 11 prior to shroud installation (April 1973). Public domain in the United States. Original filename retained. ',
      '1973年4月の打上げ前、フェアリング装着待ちのパイオニア11号の NASA 記録写真。米国でパブリックドメイン。元のファイル名を使用。',
    ],
  ],
  [
    'NASA／美國國家太空科學資料中心（NSSDC）先鋒一號衛星照片，美國公有領域。保留原檔名。',
    [
      'Photograph of the Vanguard 1 satellite by NASA / NSSDC. Public domain in the United States. Original filename retained. ',
      'NASA／NSSDC によるヴァンガード1号衛星の写真。米国でパブリックドメイン。元のファイル名を使用。',
    ],
  ],
  [
    "Bilawal Sidhu（God's Eye View）以原創腳本生成的天宮空間站 T 字構型 3D 模型，",
    [
      "Original procedural 3D model of the Tiangong T-configuration space station by Bilawal Sidhu (God's Eye View), ",
      "Bilawal Sidhu（God's Eye View）がオリジナルスクリプトで生成した天宮宇宙ステーションT字構成の3Dモデル、",
    ],
  ],
  [
    '（Copyright (c) 2026 Bilawal Sidhu）。保留原檔名。',
    [
      ' (Copyright (c) 2026 Bilawal Sidhu). Original filename retained. ',
      '（Copyright (c) 2026 Bilawal Sidhu）。元のファイル名を使用。',
    ],
  ],
  ['原始模型', ['Original model', '元のモデル']],
  ['授權說明', ['License notes', 'ライセンス情報']],
]);
