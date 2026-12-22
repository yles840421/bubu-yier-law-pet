# 布布與一二・司律法條養成 PWA

透過回答台灣司律考試精簡法條選擇題，餵食、陪玩、帶出遊並買禮物送給 **布布（棕熊）** 與 **一二（黑白熊）** 的免費 iOS PWA 小遊戲！

## 批次新增題庫（背後程式輸入）

題庫位於 `data/questions.json`，遊戲介面不提供輸入框。日後可用以下任一方式批次擴充：

1. 直接編輯 `data/questions.json`，新增題目物件：
   ```json
   {
     "id": "crim-007",
     "subject": "刑法",
     "question": "刑法「毀損器物罪」為第幾條？最重本刑為何？",
     "options": ["第354條，2年以下", "第353條，5年以下", "第352條，3年以下", "第355條，3年以下"],
     "answer": 0,
     "note": "刑法第354條：處2年以下有期徒刑、拘役或1萬5千元以下罰金。"
   }
   ```
   *(註：遊戲顯示選項時會自動隨機打亂，所以 `answer` 固定寫 `0` 把正解放第一個也完全沒問題！)*

2. 使用批次匯入腳本（支援 `.json` 或 `.csv`，自動去除重複題目）：
   ```bash
   python3 scripts/import_questions.py new_questions.csv
   ```

## 免費上線到 iPhone（永久有效）

- **GitHub Pages**：將整個資料夾推送到 GitHub Repository → Settings → Pages → 選擇 `main` 分支，即可獲得免費永久 HTTPS 網址。
- **Cloudflare Pages / Netlify Drop**：直接拖曳整個 `bubu-yier-law-pet` 資料夾即可免費上線。
- 在 iPhone 用 Safari 開啟網址 → 點擊底部「分享」→「**加入主畫面**」，即可像原生 App 一樣全螢幕離線遊玩。
