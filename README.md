<p align="center">
  <img src="assets/logo.svg" alt="太空探索實驗室 Logo" width="160">
</p>

<h1 align="center">太空探索實驗室｜Three.js Space Lab</h1>

<p align="center"><b>繁體中文</b> ｜ <a href="README-en.md">English</a></p>

<p align="center">
  <a href="https://bruce-yang-422.github.io/threejs-space-lab/"><img src="https://img.shields.io/badge/線上展示-GitHub%20Pages-2ea44f?logo=githubpages&logoColor=white" alt="線上展示"></a>
  <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-0.171.0-000000?logo=threedotjs&logoColor=white" alt="Three.js 0.171.0"></a>
  <a href="https://get.webgl.org/"><img src="https://img.shields.io/badge/WebGL-必要-990000?logo=webgl&logoColor=white" alt="需要 WebGL"></a>
  <img src="https://img.shields.io/badge/建置-不需要-0a7bbb" alt="不需要建置">
  <a href="CREDITS.md"><img src="https://img.shields.io/badge/素材授權-CC%20BY%20%7C%20公有領域%20%7C%20MIT-f0a020" alt="素材授權"></a>
  <a href="https://github.com/bruce-yang-422/threejs-space-lab/commits/main"><img src="https://img.shields.io/github/last-commit/bruce-yang-422/threejs-space-lab?label=%E6%9C%80%E5%BE%8C%E6%8F%90%E4%BA%A4" alt="最後提交"></a>
  <a href="https://github.com/bruce-yang-422/threejs-space-lab"><img src="https://img.shields.io/github/repo-size/bruce-yang-422/threejs-space-lab?label=%E5%84%B2%E5%AD%98%E5%BA%AB%E5%A4%A7%E5%B0%8F" alt="儲存庫大小"></a>
</p>

在瀏覽器中探索太陽系的互動式 3D 網站，使用 Three.js 製作。你可以旋轉、縮放並點選行星與衛星，切換到真實比例看看太陽系實際有多空曠，也能近看太空站、太空望遠鏡和人造衛星的 3D 模型。網站只由靜態檔案組成，不需要安裝套件或建置。

**線上展示：<https://bruce-yang-422.github.io/threejs-space-lab/>**

## 功能

- **太陽系全景**：太陽、九大行星（冥王星標示為矮行星）與主要天然衛星。行星依各自速度公轉，土星有傾斜的環。
- **主要天然衛星**：月球、木星四大衛星、土衛二、土衛五、泰坦、土衛八、天衛三、天衛四、崔頓與卡戎，共 13 顆，各自繞母星運行，崔頓為逆行軌道。
- **真實比例模式**：太陽、行星、衛星的半徑與距離改用同一套單位，行星位置依當天日期推算。全景中會顯示天體小標籤，點一下就能聚焦。
- **天體資訊**：點選天體後，鏡頭會鎖定並追蹤目標。資訊面板顯示半徑、公轉週期、平均溫度、簡介和貼圖來源。拖曳畫面不會誤選天體。
- **可穿越蟲洞（理論模擬）**　從「其他」選取蟲洞，旋轉視角、切換兩端星空或調整喉部半徑。光線依 Ellis 幾何偏折，資訊卡同步顯示理論張力。宇宙中尚無已確認的蟲洞。
- **銀河系**　以 [Spitzer 銀河系俯視插畫](https://www.spitzer.caltech.edu/image/ssc2008-10a1-the-milky-way-galaxy) 呈現銀棒、塵帶與旋臂；轉至側面可見立體星盤與隆起的銀心。獵戶臂上的太陽系標記距銀心約 8.3 kpc。銀盤星點依 SDSS 雙指數密度抽樣，銀心採用 VVV 三軸近似。星點依半徑以不同角速度公轉，旋臂插畫隨銀棒轉動，1× 每秒推進 500 萬年。[NASA](https://science.nasa.gov/solar-system/solar-system-facts/) · [GRAVITY](https://doi.org/10.1051/0004-6361/202040208)
- 從「銀河系 → 北斗七星」可切換太陽系視角與側視，查看七星名稱、斗形連線與距離。點星點、星名或側欄子項可進入該星光球近景，繞行並查看半徑與有效溫度。 [Hipparcos I/311](https://vizier.cds.unistra.fr/viz-bin/VizieR?-source=I/311/hip2)
- 銀河系側欄的「黃道十二星座」提供十二張從太陽系觀看的星圖。北斗七星和十二張星圖共用「顯示星座虛線」開關，切換星圖時會沿用選擇。 點星點可繞行恆星，點青色圓環可查看哈伯星雲影像。背景使用 HYG 亮星表，依觀測位置重算方向與相對亮度；距離及星等受原星表取樣限制。
- **M87* 核心黑洞與周邊星圖**：從「其他」進入。模型以 EHT 2017 的質量和距離校準史瓦西半徑、天文單位與動畫時間；42 ± 3 微角秒為觀測亮環直徑。預設視角假設吸積盤與噴流對齊。點選資訊卡的小星圖可查看 41 個 HST 歷史新星的 J2000 位置及投影距離。近景中的背景星點為裝飾。[EHT 觀測](https://doi.org/10.3847/2041-8213/ab0ec7) · [Shara 等人，表 3](https://arxiv.org/pdf/1602.00758#page=56)
- **探索側邊欄**：分類目錄共 44 項，一次只展開一個分類，並顯示各分類的項目數。可用搜尋框依中文或英文名稱篩選，也能把側邊欄收合起來。
- **太空載具**：載具分為太空站、軌道實驗室與望遠鏡、著名人造衛星、現役深空飛行器、退役但仍在太空，共 18 項。
- **3D 模型**：國際太空站、哈伯、韋伯、TESS、克卜勒、史匹哲與航海家一號使用 NASA 發布的 GLB 模型，天宮使用開放授權模型。模型在需要時才載入，載入失敗會改顯示站內的簡化模型。福衛五號依公開概念圖在站內重建。
- **地球軌道模式**：國際太空站、天宮、哈伯、費米、Landsat、向日葵 9 號與 GPS 依軌道高度畫在地球周圍。國際太空站以 51.6° 傾角沿軌道移動，TESS 顯示近地點約 17、遠地點約 59 個地球半徑的高橢圓軌道。
- **韋伯的日地 L2 位置**：地球、月球與 L2 使用同一尺度，畫面標示 JWST 與地球的位置。資訊面板可切換到韋伯的 3D 模型。
- **拉格朗日點**：日地 L1–L5 圖層可以手動開關，進入韋伯位置視角時會自動顯示。
- **參考影像**：先鋒十號、先鋒十一號、克卜勒、史匹哲與先鋒一號附有 NASA 參考影像，福衛五號附在軌概念圖與署名。
- **尺度尺**：右下角依目前的檢視模式，換算畫面距離的實際長度（m、km 或 AU）。
- **效能模式**：關閉 Bloom 發光和陰影，並降低解析度，適合效能較低的裝置。
- **素材授權頁**：列出每張貼圖、照片和模型的來源與授權，可搜尋、依類別篩選、放大檢視縮圖，並提供繁體中文、英文、日文。

## 開始使用

直接開啟[線上展示](https://bruce-yang-422.github.io/threejs-space-lab/)即可使用。瀏覽器須支援 WebGL，並能連線至 jsDelivr 載入 Three.js 0.171.0 與 Draco 解碼器。

要在本機執行，請啟動本機伺服器。頁面使用 ES 模組並載入本機貼圖與模型，直接以 `file://` 開啟會被瀏覽器阻擋。

```powershell
git clone https://github.com/bruce-yang-422/threejs-space-lab.git
cd threejs-space-lab
python -m http.server 8000
```

然後在瀏覽器開啟 `http://localhost:8000/`。

國際太空站模型約 65 MB，第一次開啟時需要一些時間下載。

## 操作方式

| 操作 | 說明 |
| --- | --- |
| 拖曳 | 旋轉鏡頭 |
| 滾輪或「鏡頭距離」滑桿 | 拉近、拉遠 |
| 點選天體或左側目錄 | 聚焦並追蹤目標 |
| 側邊欄搜尋框 | 依中文或英文名稱篩選目錄 |
| 側邊欄右上角的 « | 收合或展開側邊欄 |
| 資訊面板中的按鈕 | 在軌道視角、L2 位置與 3D 模型之間切換 |
| 「公轉速度」滑桿 | 調整動畫速度（0–3 倍） |
| 「暫停」、「運行中」狀態鈕或空白鍵 | 暫停或繼續動畫 |
| 「解除追蹤」 | 停止跟隨目前的目標 |
| 「全景」 | 回到太陽系全景 |
| 「效能模式」 | 切換高畫質與效能模式 |
| 「日地拉格朗日點 L1–L5」 | 開關日地拉格朗日點圖層 |
| 「真實比例」開關 | 在展示比例與真實比例之間切換 |

## 比例與資料說明

- **展示比例**是預設模式。行星之間採近似真實的直徑比例，太陽尺寸、行星軌道距離和衛星軌道距離則經過壓縮，方便在同一畫面觀察。
- **真實比例**模式中，太陽、行星、冥王星和衛星的半徑與距離都用同一套單位。行星位置使用 [JPL 1800–2050 年近似軌道元素](https://ssd.jpl.nasa.gov/planets/approx_pos.html)，冥王星使用 Standish 與 Williams 的近似元素。
- 真實比例的日期從瀏覽器當天起算，速度 1× 時每秒推進 8 天，推演到 2050 年初停止。
- 球形天體使用代表性半徑。月球使用平均距離的圓軌道，日地 L 點使用圓形限制三體近似。這些近似適合比較尺度，無法預測精確的凌日、日食或任務位置。
- 天然衛星的半徑、軌道半長軸與週期採 [JPL 物理參數](https://ssd.jpl.nasa.gov/sats/phys_par/)及[平均軌道元素](https://ssd.jpl.nasa.gov/sats/elem/)，畫面以簡化的圓軌道呈現。月球以外的衛星表面為示意材質。
- 地球軌道模式中，軌道高度按比例呈現，載具模型則放大以便辨識。1× 速度時，國際太空站每秒推進 2 分鐘，TESS 每 32 秒繞行一圈。
- 3D 模型經過置中與縮放，不代表實際尺寸。載具位置是依公開軌道參數做的示意，未接入即時星曆。

## 專案結構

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

- [首頁](index.html) 引用 `styles/explorer.css` 和 [探索入口](src/explorer/main.js)。[側邊欄](src/explorer/sidebar.js) 獨立處理搜尋及收合，探索入口連接鏡頭、操作事件與動畫更新。天體資料在 [body-catalog.js](src/explorer/bodies/body-catalog.js)，軌道計算在 [orbital-math.js](src/explorer/bodies/orbital-math.js)，兩種比例的切換在 [true-scale.js](src/explorer/true-scale.js)。
- 載具選取由 [mission-views.js](src/explorer/missions/mission-views.js) 處理。它依任務切換到軌道或近看視角，透過 [model-loader.js](src/explorer/missions/model-loader.js) 從 `assets/models/` 載入 GLB。
- [授權頁](credits.html) 引用 `styles/credits.css` 和 [授權頁入口](src/credits/main.js)。[cards.js](src/credits/cards.js) 讀取 [素材清單](src/credits/asset-catalog.js) 建立卡片，介面文字、天體譯名與授權敘述的翻譯放在 [translations.js](src/credits/translations.js)。

## 部署到 GitHub Pages

1. 在儲存庫的 **Settings → Pages** 中，將來源設為 **Deploy from a branch**。
2. 選擇 `main` 分支和 `/ (root)` 目錄後儲存。

部署時請連同 `src/`、`styles/`、`assets/` 一起發布，保留上方的目錄結構。

## 素材來源與授權

| 素材 | 來源 | 授權 |
| --- | --- | --- |
| 太陽、行星貼圖 | Solar System Scope | CC BY 4.0 |
| 地球、月球貼圖 | NASA SVS | 美國公有領域 |
| 冥王星貼圖 | Stellarium | CC BY 4.0 |
| 太空載具 3D 模型 | NASA Science 3D Resources | 依 NASA 媒體使用規範署名 |
| 天宮 3D 模型 | Bilawal Sidhu（gods-eye-view） | MIT |
| 載具參考影像 | NASA／Wikimedia Commons | 美國公有領域 |
| 福衛五號概念圖 | Tiouraren（Y.-C. Tsai）／Wikimedia Commons | CC BY-SA 4.0 |

月球以外的天然衛星使用站內程序產生的材質，沒有外部素材。逐檔的作者、原始連結和修改紀錄請見 [CREDITS.md](CREDITS.md) 或 [素材授權頁](credits.html)。

新增或替換素材時，請更新 `CREDITS.md`、`src/credits/asset-catalog.js` 及對應翻譯。探索頁的貼圖署名位於 `body-catalog.js`，載具來源位於 `mission-catalog.js` 或對應的任務視角。

本儲存庫尚未指定程式碼的授權條款。

## 問題回報與貢獻

發現錯誤或有建議時，請到 [Issues](https://github.com/bruce-yang-422/threejs-space-lab/issues) 回報。也歡迎提交 Pull Request。

本專案由 Bruce Yang 維護。

> 本檔案的英文版為 [README-en.md](README-en.md)。修改其中一份時，請同步更新另一份。
