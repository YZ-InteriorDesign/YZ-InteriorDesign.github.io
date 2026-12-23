# YZ設計 / YZ-InteriorDesign 官方形象網站

> **設計來自人性**

本專案為 **YZ設計（YZ-InteriorDesign）** 的靜態形象官網，託管於 GitHub Pages：`https://yz-interiordesign.github.io`。

## 檔案結構

- `index.html`：網站主頁面（首頁大圖、設計理念、精選作品、核心價值、服務流程、預約諮詢）
- `styles.css`：溫潤極簡建築美學樣式與響應式設計（支援電腦、平板、手機）
- `site-data.js`：**主要內容設定檔**（品牌資訊、聯絡方式、作品集資料集中管理）
- `app.js`：作品分類篩選、作品詳情彈窗、捲動動畫與表單互動邏輯
- `assets/`：網站配圖與品牌圖示（`hero.jpg`、`work-01.jpg` ~ `work-04.jpg`、`favicon.svg`）

## 日後如何自行修改內容？

1. **補上聯絡方式**：開啟 `site-data.js`，在 `contact` 區塊填入 `email`、`phone`、`line`、`instagram`、`address` 等欄位，存檔更新後網站就會自動顯示。
2. **替換作品照片**：將新照片命名為相同檔名上傳覆蓋 `assets/` 內圖片，或在 `site-data.js` 的 `projects` 陣列中新增／修改作品資料與圖片路徑。
