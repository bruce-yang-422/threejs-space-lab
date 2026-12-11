<p align="center">
  <img src="solar-system-assets/logo.svg" alt="太空探索實驗室 Logo" width="160">
</p>

<h1 align="center">太空探索實驗室｜Three.js Space Lab</h1>

<p align="center">
  <a href="https://bruce-yang-422.github.io/threejs-space-lab/"><img src="https://img.shields.io/badge/線上展示-GitHub%20Pages-2ea44f?logo=githubpages&logoColor=white" alt="線上展示"></a>
  <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-0.171.0-000000?logo=threedotjs&logoColor=white" alt="Three.js 0.171.0"></a>
  <a href="https://get.webgl.org/"><img src="https://img.shields.io/badge/WebGL-必要-990000?logo=webgl&logoColor=white" alt="需要 WebGL"></a>
  <img src="https://img.shields.io/badge/建置-不需要-0a7bbb" alt="不需要建置">
  <a href="CREDITS.md"><img src="https://img.shields.io/badge/素材授權-CC%20BY%20%7C%20公有領域%20%7C%20MIT-f0a020" alt="素材授權"></a>
  <a href="https://github.com/bruce-yang-422/threejs-space-lab/commits/main"><img src="https://img.shields.io/github/last-commit/bruce-yang-422/threejs-space-lab?label=最後提交" alt="最後提交"></a>
  <a href="https://github.com/bruce-yang-422/threejs-space-lab"><img src="https://img.shields.io/github/repo-size/bruce-yang-422/threejs-space-lab?label=儲存庫大小" alt="儲存庫大小"></a>
</p>

在瀏覽器中探索太陽系的互動式 3D 網站，使用 Three.js 製作。你可以旋轉、縮放並點選行星，近看太空站、太空望遠鏡和人造衛星的 3D 模型，也能查看它們在地球軌道或日地 L2 的位置。網站只由靜態檔案組成，不需要安裝套件或建置。

An interactive 3D space exploration site built with Three.js. Rotate and zoom to explore the Solar System, satellites, space stations, and space telescopes.

**線上展示：<https://bruce-yang-422.github.io/threejs-space-lab/>**

## 功能

- **太陽系全景**：太陽、九大行星（冥王星標示為矮行星）與月球。行星依各自速度公轉，土星有傾斜的環。
- **天體資訊**：點選天體後，鏡頭會鎖定並追蹤目標。資訊面板顯示半徑、公轉週期、平均溫度、簡介和貼圖來源。拖曳畫面不會誤選天體。
- **太空載具目錄**：左側目錄分為太空站、軌道實驗室與望遠鏡、著名人造衛星、現役深空飛行器、退役但仍在太空，共 18 項。
- **3D 模型**：國際太空站、哈伯、韋伯、TESS、克卜勒、史匹哲與航海家一號使用 NASA 發布的 GLB 模型，天宮使用開放授權模型。模型在需要時才載入，載入失敗會改顯示站內的簡化模型。福衛五號依公開概念圖在站內重建。
- **地球軌道模式**：國際太空站、天宮、哈伯、費米、Landsat、向日葵 9 號與 GPS 依軌道高度畫在地球周圍。國際太空站以 51.6° 傾角沿軌道移動，TESS 顯示近地點約 17、遠地點約 59 個地球半徑的高橢圓軌道。
- **韋伯的日地 L2 位置**：地球、月球與 L2 使用同一尺度，畫面標示 JWST 與地球的位置。資訊面板可切換到韋伯的 3D 模型。
- **拉格朗日點**：日地 L1–L5 圖層可以手動開關，進入韋伯位置視角時會自動顯示。
- **參考影像**：先鋒十號、先鋒十一號、克卜勒、史匹哲與先鋒一號附有 NASA 參考影像，福衛五號附在軌概念圖與署名。
- **尺度尺**：右下角依目前的檢視模式，換算畫面距離的實際長度（m、km 或 AU）。
- **效能模式**：關閉 Bloom 發光和陰影，並降低解析度，適合效能較低的裝置。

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
| 資訊面板中的按鈕 | 在軌道視角、L2 位置與 3D 模型之間切換 |
| 「公轉速度」滑桿 | 調整動畫速度（0–3 倍） |
| 「暫停」 | 暫停或繼續公轉 |
| 「解除追蹤」 | 停止跟隨目前的目標 |
| 「全景」 | 回到太陽系全景 |
| 「效能模式」 | 切換高畫質與效能模式 |
| 「日地拉格朗日點 L1–L5」 | 開關日地拉格朗日點圖層 |
| 「真實比例」 | 切換為真實距離與尺寸的太陽系 |

## 比例與資料說明

- 左側「主要天然衛星」可選取月球、木星四大衛星、泰坦、恩克拉多斯等。新增天然衛星的表面為示意材質。實體半徑與名義軌道半長軸、週期採 [JPL 物理參數](https://ssd.jpl.nasa.gov/sats/phys_par/)及[平均軌道元素](https://ssd.jpl.nasa.gov/sats/elem/)，畫面用簡化圓軌道呈現。

- **展示比例**為預設模式。底部可切換到**真實比例**，此時太陽、行星、冥王星和月球的半徑與距離都用同一套單位。全景可用小標籤選取天體。
- 真實比例的行星位置使用 [JPL 1800–2050 年近似軌道元素](https://ssd.jpl.nasa.gov/planets/approx_pos.html)，冥王星使用 Standish–Williams 的近似元素。球形天體使用代表性半徑；月球使用平均距離的圓軌道，日地 L 點使用圓形限制三體近似。這些近似適合尺度比較，無法預測精確凌日、日食或任務位置。
- 真實模式的日期從瀏覽器當天起算，速度 1× 時每秒推進 8 天，推演到 2050 年初停止。載具近看與任務軌道仍為獨立視角。

- 全景模式中，行星之間採近似真實的直徑比例。太陽尺寸和軌道距離經過壓縮，方便在同一畫面觀察。
- 「真實比例」模式依 JPL 行星近似軌道根數（適用 1800–2050 年）計算行星位置，冥王星使用 Standish & Williams 的軌道根數。
- 地球軌道模式中，軌道高度按比例呈現，載具模型則放大以便辨識。1× 速度時，國際太空站每秒推進 2 分鐘，TESS 每 32 秒繞行一圈。
- 3D 模型經過置中與縮放，不代表實際尺寸。載具位置是依公開軌道參數做的示意，未接入即時星曆。

## 專案結構

| 路徑 | 內容 |
| --- | --- |
| [index.html](index.html) | 主頁面：介面、天體與載具資料、Three.js 場景與模型載入 |
| [planetary-orbits.mjs](planetary-orbits.mjs) | 行星軌道根數與位置計算 |
| [credits.html](credits.html) | 附縮圖的素材授權頁，支援繁體中文、英文、日文 |
| [CREDITS.md](CREDITS.md) | 素材來源與授權的文字版 |
| [solar-system-assets/](solar-system-assets/) | 天體貼圖、載具參考影像與專案 Logo |
| [solar-system-assets/models/](solar-system-assets/models/) | 太空載具的 GLB 模型 |
| `.nojekyll` | 讓 GitHub Pages 直接提供靜態檔案，不經 Jekyll 處理 |

## 部署到 GitHub Pages

1. 在儲存庫的 **Settings → Pages** 中，將來源設為 **Deploy from a branch**。
2. 選擇 `main` 分支和 `/ (root)` 目錄後儲存。

部署時請保留 `index.html`、`planetary-orbits.mjs`、`credits.html` 與 `solar-system-assets/` 的相對位置。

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

逐檔的作者、原始連結和修改紀錄請見 [CREDITS.md](CREDITS.md) 或 [素材授權頁](credits.html)。

新增或替換素材時，請同步更新 `CREDITS.md`、`credits.html` 以及 `index.html` 中的署名與來源連結，記錄原始作品頁、作者、授權和修改內容。

本儲存庫尚未指定程式碼的授權條款。

## 問題回報與貢獻

發現錯誤或有建議時，請到 [Issues](https://github.com/bruce-yang-422/threejs-space-lab/issues) 回報。也歡迎提交 Pull Request。

本專案由 Bruce Yang 維護。
