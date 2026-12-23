# BANKSY — Art or Vandalism?

公開網站：[直接開啟展覽](https://fanny-liu-tcssh.github.io/banksy-interactive-gallery/)。網站已包含 34 張教師提供的展場照片，開啟即自動顯示，不需要本機伺服器、選取資料夾或手動匯入。

## 內容與互動

| 展區 | 功能 |
| --- | --- |
| The Gallery | 實拍作品展示牆、主題篩選、搜尋、放大、全螢幕；有照片的作品優先顯示 |
| Who Is Banksy? | B1–B2 英文介紹、繁中輔助、引導筆記 |
| Timeline | 1990 年代至 2022 年共 12 個節點 |
| Crazy Stories | 5 個先預測、後揭曉的故事 |
| Textbook → Gallery | 課文原圖待確認；Bernie Boston 歷史照片與 Banksy 作品清楚分開 |
| Make Peace, Not War | 雙作品比較、八組課文語言重點、即時回饋 |
| Animal Kingdom | 九件 2024 動物系列任務，完整展場總覽可直接閱讀 |
| Art or Vandalism? | 2020 地鐵案例辯論、立場、理由與筆記儲存 |
| Your Voice | 原創噴漆、線條、英文標語、復原、清除、PNG 下載 |
| Teacher’s Desk | 50 分鐘四技能教案、分組流程、評量規準 |
| Sources | 35 筆照片對照、來源、檔案雜湊及公開展示紀錄 |

每件作品採 Observe → Interpret → Reveal → Discuss。教師模式正文至少 24px；方向鍵換作品、F 全螢幕、Esc 關閉。預設英文，右上方可開啟繁中輔助。投票與筆記只儲存在目前瀏覽器，並非全班統計。

## 公開照片

照片位於 images/exhibition，public-assets.js 自動提供圖片路徑。public-image-records.json 保存逐張來源、對應作品、SHA-256、處理方式及專案擁有者要求公開展示的指示。19.jpg 與 21.jpg 相同，只發布 19.jpg，另一檔名以路徑對應合併。

本次依使用者最新明確指示，從原先「僅本機顯示」改為 GitHub Pages 自動顯示。這份紀錄不宣稱作品或照片屬公有領域，也不將使用者的發布指示寫成第三方 Creative Commons 授權。原作者權利仍保留。展品原件、複製品或版次未確認者繼續標示待確認。

圖片保留完整畫面，依相機方位轉正並等比例縮至長邊 2000px；未裁切、加濾鏡或重繪。原始相機檔案與本機 images/local 不發布。未有獨立照片的作品保留來源頁，不用假圖補上。

## 維護與部署

| 步驟 | 指令／檔案 |
| --- | --- |
| 修改教材 | data.js |
| 修改外觀與互動 | styles.css、app.js |
| 圖片來源及公開清單 | public-image-records.json、public-assets.js |
| 建立公開版本 | npm run build |
| 教材／圖片檢查 | npm test |
| 瀏覽器驗收 | npm install 後執行 npm run test:e2e；需 Microsoft Edge，或設定 PLAYWRIGHT_CHANNEL |
| 預覽公開包 | node scripts/serve.mjs --public |
| 準備發布 | node scripts/stage-publish.mjs |
| 發布至既有 GitHub | node scripts/publish-reviewed.mjs；需已登入且具權限的 gh |

GitHub Pages 使用 main 分支根目錄。所有資源使用相對路徑，圖片由同一個公開網站提供，不依賴教師電腦或第三方熱連結。建置與發布逐張驗證照片清單及雜湊，不會遞迴上傳整個工作資料夾。詳見 docs/DEPLOYMENT.md 與 docs/TEST_REPORT.md。
