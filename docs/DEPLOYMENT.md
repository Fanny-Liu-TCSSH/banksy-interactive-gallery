<!-- 最新版本：2026-12-24-photo-captions；52張圖像、15張聚焦裁剪版、原34張完整照片保留。 -->
# 公開網站部署說明

公開網站：[班克斯互動展覽](https://fanny-liu-tcssh.github.io/banksy-interactive-gallery/)。儲存庫：[展覽程式碼](https://github.com/Fanny-Liu-TCSSH/banksy-interactive-gallery)。部署來源為主分支根目錄。

目前公開版本包含 34 張展場照片。一般使用者開啟網站即會自動載入，不需要任何本機檔案、伺服器或選檔步驟。圖片從網站自身 images/exhibition 路徑載入。

1. 修改data.js、zh-Hant.js、app.js或styles.css。中文教材保存在zh-Hant.js；公開建置會輸出完整中文資料。圖片資料保存在public-image-records.json與public-assets.js。
2. 執行 npm run build；建置程序只複製明確列出的程式、教材及 34 張照片，並逐張驗證雜湊與公開展示紀錄。
3. 執行 npm test 及需要的瀏覽器檢查。
4. 執行 node scripts/stage-publish.mjs，將公開包放入 .publish。
5. 執行 node scripts/publish-reviewed.mjs，提交並推送至既有儲存庫。
6. 等待最新 Pages build 成功，再驗證公開網址的主視覺、作品牆、圖片路徑與手機版。

所有資源皆為相對路徑；.nojekyll 會一併發布。local-assets.js 在公開包中仍是空物件，公開照片改由 public-assets.js 提供。沒有包含教師電腦的絕對路徑，亦沒有把 images/local、相機原檔、review 或其他既有專案一起上傳。

公開展示範圍依專案擁有者本次最新指示更新。逐張來源與權利狀態如實記錄於 docs/IMAGE_RIGHTS.md 和 public-image-records.json。


## 2026年12月24日照片與中文展板更新

本次公開版本為2026-12-24-photo-captions，共52張圖像。建置僅匯出明確清單中的檔案；每張照片均比對檔案雜湊。15張裁剪版保留對應原始照片，補充圖片另記攝影出處與版本待確認。原始資料夾不改寫。部署目標維持原有主分支根目錄。
