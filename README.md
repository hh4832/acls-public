# ACLS 教學投影片（公開版）

依 **2025 AHA CPR & ECC 指引**整理的 ACLS 中文教學投影片，照 ACLS 學員課程的單元安排，適合課堂講解與學員課前預習。

**作者：** 懷顥（急診主治醫師、ACLS 講師）

## 單元

| 單元 | 資料夾 | 狀態 |
|---|---|---|
| 00 課程導覽與系統性評估 | [`intro/`](intro/) | ✓ |
| 01 高品質 CPR | [`cpr/`](cpr/) | ✓ |
| 02 呼吸道處置 | [`airway/`](airway/) | ✓ |
| 03 必會心律 | [`rhythms/`](rhythms/) | ✓ |
| 04–05 心臟停止 | [`cardiac-arrest/`](cardiac-arrest/) | ✓ |
| 06 心搏過緩 | [`bradycardia/`](bradycardia/) | ✓ |
| 07 心搏過速 | [`tachycardia/`](tachycardia/) | ✓ |
| 08 急性冠心症 | [`acs/`](acs/) | ✓ |
| 09 急性中風 | [`stroke/`](stroke/) | ✓ |
| 10 復甦後照護 | [`post-arrest/`](post-arrest/) | ✓ |
| 11 團隊動力學與 Megacode | [`team-megacode/`](team-megacode/) | ✓ |
| 12 特殊情況的復甦 | [`special/`](special/) | ✓ |
| 13 急性肺水腫、低血壓與休克 | [`shock/`](shock/) | ✓ |

## 原則

- 內容依 AHA 指引以自己的文字撰寫，註明出處；流程以自己的文字整理成重點步驟（不重製 AHA 流程圖，官方流程圖請見各頁連結），心電圖為程式產生的示意動畫。
- 只放 ACLS 學員需要的核心建議與劑量；講解細節放在講者備註（按 N）。
- 不使用第三方圖片、教科書內容或特定醫院資訊。

## 操作

← → 翻頁 · F 全螢幕 · N 講者備註 · E 播放／暫停心電圖 · P 列印（16:9 PDF）· 網址加 `#頁碼` 直接跳頁；手機自動切換直式閱讀。

## 授權

- 投影片內容：[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant)（姓名標示—非商業性—相同方式分享）
- 程式碼（`shared/`）：MIT

## 免責聲明

本教材為作者個人教學資料，不代表任職機構立場。

本投影片供教學使用，不能取代 AHA 官方課程與教材。臨床處置請依病人狀況、藥品仿單與院內規範。

## 三個版本

| 版本 | 位置 | 存取 |
|---|---|---|
| Public 公開版 | 本 repo，GitHub Pages | 公開 |
| Open 授權講師版 | 私人 repo，獨立 Vercel 專案 | 密碼（伺服器端驗證） |
| Full 講師完整版 | 私人 repo，獨立 Vercel 專案 | 密碼（伺服器端驗證） |

首頁是三版本總入口，「開始學習」進到 `learn/`（公開學習版 13 個單元，可直接把這個網址給學生）；各單元網址不變，舊的 `#units` 連結會自動轉到 `learn/`。首頁連到三個版本；Open 與 Full 的權限在各自的 Vercel 專案獨立驗證，不靠入口頁。Open 與 Full 的受限教材不會自動發布到本 repo。

## 作者識別與授權

- 每頁頁尾、原創圖表與 ECG 動畫署名由 `shared/brand.js` 加上，設定在 `shared/site.js`（作者、版本、原始網站、授權）。三個版本共用同一套程式。
- 標題頁「教材作者」與「本次授課講師」分開：網址加 `?instructor=姓名` 會在標題頁顯示「本次授課講師」。
- 未來版本的授權草案（不影響本 repo 既有的 CC BY-NC-SA 4.0 與 MIT）：[EDUCATIONAL-USE-LICENSE-DRAFT.md](EDUCATIONAL-USE-LICENSE-DRAFT.md)（尚未生效，不影響既有授權）。
