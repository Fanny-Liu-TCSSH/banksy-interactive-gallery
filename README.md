# BANKSY — Art or Vandalism?

以附件 HTML 的展示牆、主題篩選、放大與塗鴉畫板為基礎擴充的獨立靜態網站。英文教學內容為 B1–B2，提供繁體中文輔助。所有模擬 Banksy 作品的 SVG 與老鼠仿作印章均已移除。既有 Graffiti town-hall 專案保留於上層資料夾，未被覆蓋。

## 開啟網站

- 本機教學：直接開啟 `index.html`，或在本資料夾執行 `npm start`，瀏覽 `http://127.0.0.1:4173/banksy-interactive-gallery/`。
- 如本機照片尚未準備，執行 `powershell -ExecutionPolicy Bypass -File scripts/prepare-local.ps1`。來源預設是上層 `Banksy` 資料夾；亦可加 `-PhotoFolder '照片資料夾完整路徑'`。
- 公開版：執行 `npm run build` 後，以 `node scripts/serve.mjs --public` 檢視 `http://127.0.0.1:4174/banksy-interactive-gallery/`。
- 公開網站上按 **Load my photos**，選取原始 `Banksy` 資料夾，即可在該分頁讀取照片。沒有檔案上傳、後端、API Key、廣告或追蹤。重整分頁後需重新選取。

## 展區與互動

| 展區 | 內容 |
| --- | --- |
| The Gallery | 主題篩選、文字搜尋、四階段解讀、放大、全螢幕、上一件／下一件、詞彙、裝置內立場選擇 |
| Who Is Banksy? | 匿名創作身分、布里斯托背景、模板、黑色幽默、視覺反差、社會批判、引導筆記 |
| Timeline | 1990 年代至 2022 年的 12 個節點，含背景與重要性 |
| Crazy Stories | 五個先預測後揭曉的故事；可選用不透露結局的本機照片 |
| Textbook → Gallery | 課文圖像尚未確認；三件比較素材區分作者與媒材 |
| Make Peace, Not War | 雙作品比較、觀察記錄、背景揭曉、課文八組語言重點與即時回饋 |
| Animal Kingdom | 2024 年倫敦九件動物系列，每件獨立四階段任務 |
| Art or Vandalism? | 2020 地鐵真實案例、正反論點、立場與英文理由、寫作提示 |
| Your Voice | 原創噴漆／線條畫板、觸控、文字標語、復原、清除、PNG 下載 |
| Teacher’s Desk | 50 分鐘四技能教案、分組流程、B1 支援、B2 延伸、評量規準 |
| Sources | 35 張照片對照表、資料修正、來源與權限紀錄 |

每件作品的 Observe、Interpret 不顯示背景；Reveal 才顯示背景與中文摘要。再次隱藏或切換作品會回到觀察階段。教師模式圖片最大化、正文至少 24px；左右鍵切換，F 全螢幕，Esc 關閉。手機使用點擊與選單。

## 照片與授權

- 教師提供 35 個檔案，19.jpg 與 21.jpg SHA-256 相同，合併成一個時鐘條目。完整對照見 `docs/PHOTO_MAP.csv`。
- `images/local/`、`local-assets.js`、預覽截圖不提交公開儲存庫。原檔留在上層資料夾。教學衍生檔只依 EXIF 轉正並等比例縮小，不裁切、拉伸、加濾鏡或重繪。
- 目前沒有任何照片被認定已取得公開發布許可。公開包 `_site/` 只由明確允許的文字檔建立，不遞迴複製素材。
- 「展場拍到」不等於「真跡」。媒材、版次與認證未確認者明確標記。作品主題的可能解讀不等於藝術家的正式聲明。
- 五個故事中，部分展板本身已寫出結果，因此預設以清楚標示的場景描述開始，完整展板在揭曉後出現；不裁切照片或拿其他作品冒充事件照。可用 Choose a spoiler-free local photo 指定教師自備照片。
- 首張現存檔案 1.jpg 為時間軸，未見消防員紀念碑。網站沒有收錄消防員紀念碑。
- 外部來源頁是查證與欣賞連結，並非可自由下載或公開轉載的授權。

## 修改與新增

`data.js` 存放作品、故事、時間軸與來源。作品有 `image`、`sourceUrl`、`imageCredit`、`license`、`publicApproved` 欄位；本機圖像以 `files` 對應教師檔名，由 `local-assets.js` 提供路徑。`image` 預設 null；公開版不自動採用外部圖片 URL。資料、CSS 與程式分離，無建置框架依賴。

新增照片時同步更新 `photoMap` 及作品 `files`，再執行 `node scripts/inventory.mjs`。目前公開建置刻意禁止自動加入新圖；若將來取得公開使用權，須同時記錄權利人、攝影者、授權證明、可用範圍與期限，另檢視公開素材流程，不能只把 `publicApproved` 改成 true。

## 測試與部署

`npm run build` 建立可公開版本；`npm test` 檢查教材資料與圖片隔離；`npm run test:e2e` 執行瀏覽器驗收（需可用的 Playwright 套件、教師原始照片及 Microsoft Edge，或以 PLAYWRIGHT_CHANNEL 指定其他 Chromium 瀏覽器）。公開儲存庫保留建置與測試原始程式，但不含照片。操作細節見 `docs/DEPLOYMENT.md`，測試範圍與限制見 `docs/TEST_REPORT.md`。

本機筆記與選擇只儲存在本瀏覽器的 localStorage。並非全班投票系統；共用裝置會共用筆記。可下載 Markdown 筆記，沒有帳號或同步服務。畫板需先下載，切換展區會清除畫面；清除仍可立即復原。
