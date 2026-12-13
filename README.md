# 2026Australia

和媽媽 2026/12/16–12/22 的雪梨 5 日旅行手冊網站。

- 網站：https://eric022759.github.io/2026Australia/
- 技術：Next.js 靜態輸出（`output: "export"`）、Tailwind CSS、Vitest
- 部署：推到 `main` 後由 GitHub Actions 建置並發布到 GitHub Pages

## 本機開發

```bash
npm ci
npm run dev
npm run lint && npm test && npm run build
```

行程資料在 `src/data/`（`itinerary.ts`、`destinations.ts`、`images.ts`）。訂位代號、訂單編號與付款金額刻意不放進 repo。
圖片來自 Wikimedia Commons，作者與授權列在網站「實用資訊」頁。
