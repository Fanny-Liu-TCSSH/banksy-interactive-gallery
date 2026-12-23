# GitHub Pages 部署

公開儲存庫只接收 `_site/` 內的允許檔案。不要從上層 Graffiti 或本專案直接 `git add .` 後發布；這些路徑含本機照片或其他既有專案。

1. 在本專案執行 `node scripts/inventory.mjs`、`npm run build`、`npm test`。
2. 用 `node scripts/serve.mjs --public` 檢查子目錄版本。公開輸出應為零照片，`local-assets.js` 是空物件。
3. 將 `_site/` 的內容放入 `banksy-interactive-gallery` 儲存庫根目錄；保留 `.nojekyll`。
4. 推送 main，Pages 選 Deploy from a branch → main → /(root)。
5. 等待 Pages 部署成功，檢查首頁、資料／CSS／JS、手機、來源頁及 Load my photos。照片只在本機選檔後顯示。

網站全用相對路徑，不使用 `/assets/...` 絕對根路徑，支援 GitHub Pages 子目錄。公開輸出包含 release-manifest.json，應顯示 teacherImages、artworkImages、unapprovedImages 均為 0。

若權利將來確認，不直接把本機資料夾複製到公開儲存庫。先更新授權紀錄，逐件檢視權利範圍，再修改有審查的公開圖片建置流程。

本機照片不在公開版，因此網站上的 Load my photos 是教師開課步驟，並不是圖片上傳授權流程。

本次已部署：[公開網站](https://fanny-liu-tcssh.github.io/banksy-interactive-gallery/)、[儲存庫](https://github.com/Fanny-Liu-TCSSH/banksy-interactive-gallery)。設定為 main → /(root)。線上資源、全螢幕與本機選圖已實測，遠端儲存庫確認不含照片。
