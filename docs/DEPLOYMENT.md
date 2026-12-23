# GitHub Pages 公開照片版

公開網站：[BANKSY — Art or Vandalism?](https://fanny-liu-tcssh.github.io/banksy-interactive-gallery/)。儲存庫：[banksy-interactive-gallery](https://github.com/Fanny-Liu-TCSSH/banksy-interactive-gallery)。Pages 來源為 main → /(root)。

目前公開版本包含 34 張展場照片。一般使用者開啟網站即會自動載入，不需要任何本機檔案、伺服器或選檔步驟。圖片從網站自身 images/exhibition 路徑載入。

1. 修改 data.js、app.js 或 styles.css。圖片資料保存在 public-image-records.json 與 public-assets.js。
2. 執行 npm run build；建置程序只複製明確列出的程式、教材及 34 張照片，並逐張驗證雜湊與公開展示紀錄。
3. 執行 npm test 及需要的瀏覽器檢查。
4. 執行 node scripts/stage-publish.mjs，將公開包放入 .publish。
5. 執行 node scripts/publish-reviewed.mjs，提交並推送至既有儲存庫。
6. 等待最新 Pages build 成功，再驗證公開網址的主視覺、作品牆、圖片路徑與手機版。

所有資源皆為相對路徑；.nojekyll 會一併發布。local-assets.js 在公開包中仍是空物件，公開照片改由 public-assets.js 提供。沒有包含教師電腦的絕對路徑，亦沒有把 images/local、相機原檔、review 或其他既有專案一起上傳。

公開展示範圍依專案擁有者本次最新指示更新。逐張來源與權利狀態如實記錄於 docs/IMAGE_RIGHTS.md 和 public-image-records.json。
