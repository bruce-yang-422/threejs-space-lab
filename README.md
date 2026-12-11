# 太空探索實驗室｜Three.js Space Lab

使用 Three.js 打造的互動式 3D 太空探索網站，可旋轉與縮放觀察太陽系、衛星、太空站和太空望遠鏡。

An interactive 3D space exploration site built with Three.js. Rotate and zoom to explore the Solar System, satellites, space stations, and space telescopes.

## 本機預覽

在此資料夾開啟終端機，執行下列指令，再打開 [本機預覽](http://localhost:8000/)。

```powershell
python -m http.server 8000
```

網站不需要建置。瀏覽器須支援 WebGL，並能連線至 jsDelivr 載入 Three.js 0.171.0。

## 操作方式

- 拖曳旋轉鏡頭，使用滾輪或「鏡頭距離」滑桿拉近、拉遠。
- 從左側目錄選取行星或載具。點選畫面中的天體也可聚焦。
- 用「公轉速度」與「暫停」控制動畫。「解除追蹤」停止跟隨目標，「全景」回到太陽系。
- 切換「效能模式」降低渲染負荷。尺度尺依目前的檢視模式換算。

## 比例與位置

行星彼此採近似真實的直徑比例。太陽尺寸和行星軌道距離採示意比例。地球軌道模式按資料中設定的軌道高度呈現距離，並放大載具模型以便辨識。載具位置說明與畫面是教學示意，目前尚未接入即時星曆。

## 專案檔案

- [index.html](index.html) 包含介面、天體資料與 Three.js 場景，使用 OrbitControls 控制鏡頭，以 Bloom 呈現發光效果。
- [solar-system-assets/](solar-system-assets/) 放置天體貼圖與參考照片。新增或替換影像時，請同步更新頁面左側的「素材來源與授權」，記錄原始作品頁、作者、授權和修改。公開前請逐項核對標為待確認的素材。

## GitHub Pages

完整的素材署名請見 [素材來源與授權](credits.html)。

將此資料夾的內容放在儲存庫的發布根目錄，保留 `index.html` 與 `solar-system-assets/` 的相對位置。設定發布來源時，選擇包含這些檔案的分支與目錄。
