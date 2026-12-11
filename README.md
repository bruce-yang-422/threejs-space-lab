# 太空探索實驗室｜Three.js Space Lab

在瀏覽器中探索太陽系的互動式 3D 網站，使用 Three.js 製作。你可以旋轉、縮放並點選行星，查看太空站、太空望遠鏡和人造衛星的示意模型。網站只由靜態檔案組成，不需要安裝套件或建置。

An interactive 3D space exploration site built with Three.js. Rotate and zoom to explore the Solar System, satellites, space stations, and space telescopes.

## 功能

- **太陽系全景**：太陽、九大行星（冥王星標示為矮行星）與月球。各行星依公轉速度繞行，土星有傾斜的環。
- **天體資訊**：點選天體後，鏡頭會靠近並持續追蹤。資訊面板顯示半徑、公轉週期、平均溫度、簡介和貼圖來源。
- **太空載具目錄**：左側目錄收錄太空站、軌道望遠鏡、人造衛星、深空探測器和退役後仍在太空的載具。
- **地球軌道模式**：國際太空站、哈伯、Landsat 等在地球軌道運行的載具，會依軌道高度畫在地球周圍。
- **近距離模型**：國際太空站、哈伯、韋伯、TESS、克卜勒與航海家一號支援 NASA GLB 模型，福衛五號另有站內重建模型。
- **拉格朗日點**：日地 L1–L5 圖層可以手動切換，進入韋伯位置視角時會自動顯示。L1／L2 與地球模型重疊時隱藏標記。
- **尺度尺**：右下角依目前的檢視模式，換算畫面距離的實際長度（km 或 AU）。
- **效能模式**：關閉 Bloom 發光和陰影，並降低解析度，適合效能較低的裝置。

## 開始使用

需要支援 WebGL 的瀏覽器，並能連線至 jsDelivr 載入 Three.js 0.171.0。

頁面使用 ES 模組並載入本機貼圖，直接以 `file://` 開啟可能會被瀏覽器阻擋。請在專案資料夾啟動本機伺服器：

```powershell
git clone https://github.com/bruce-yang-422/threejs-space-lab.git
cd threejs-space-lab
python -m http.server 8000
```

然後在瀏覽器開啟 `http://localhost:8000/`。

## 操作方式

| 操作 | 說明 |
| --- | --- |
| 拖曳 | 旋轉鏡頭 |
| 滾輪或「鏡頭距離」滑桿 | 拉近、拉遠 |
| 點選天體或左側目錄 | 聚焦並追蹤目標 |
| 「公轉速度」滑桿 | 調整動畫速度（0–3 倍） |
| 「暫停」 | 暫停或繼續公轉 |
| 「解除追蹤」 | 停止跟隨目前的目標 |
| 「全景」 | 回到太陽系全景 |
| 「效能模式」 | 切換高畫質與效能模式 |
| 「日地拉格朗日點 L1–L5」 | 開關日地拉格朗日點示意圖層 |

## 比例與資料說明

- 行星之間採近似真實的直徑比例。太陽尺寸和軌道距離經過壓縮，方便在同一畫面觀察。
- 地球軌道模式中，軌道高度按比例呈現，載具模型則放大以便辨識。
- 載具位置與模型僅供教學示意，未接入即時星曆，也不代表工程尺寸。

## 專案結構

| 路徑 | 內容 |
| --- | --- |
| [index.html](index.html) | 主頁面：介面、天體與載具資料、Three.js 場景（OrbitControls 和 UnrealBloomPass） |
| [credits.html](credits.html) | 附縮圖的素材授權頁，支援繁體中文、英文、日文 |
| [CREDITS.md](CREDITS.md) | 素材來源與授權的文字版 |
| [solar-system-assets/](solar-system-assets/) | 天體貼圖、參考照片與 GLB 模型 |
| `.nojekyll` | 讓 GitHub Pages 直接提供靜態檔案，不經 Jekyll 處理 |

## 部署到 GitHub Pages

1. 在儲存庫的 **Settings → Pages** 中，將來源設為 **Deploy from a branch**。
2. 選擇 `main` 分支和 `/ (root)` 目錄後儲存。

部署時請保留 `index.html`、`credits.html` 與 `solar-system-assets/` 的相對位置。

## 素材來源與授權

天體貼圖和參考照片來自 Solar System Scope（CC BY 4.0）、NASA（美國公有領域）與 Stellarium（CC BY 4.0）。完整署名請見 [CREDITS.md](CREDITS.md) 或 [素材授權頁](credits.html)。

新增或替換影像時，請同步更新 `CREDITS.md`、`credits.html` 以及 `index.html` 中的 `textureCredits`，記錄原始作品頁、作者、授權和修改內容。

本儲存庫尚未指定程式碼的授權條款。

## 問題回報與貢獻

發現錯誤或有建議時，請到 [Issues](https://github.com/bruce-yang-422/threejs-space-lab/issues) 回報。也歡迎提交 Pull Request。

本專案由 Bruce Yang 維護。
