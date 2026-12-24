# 川魚堂來客系統

給一人經營的火鍋店老闆：傳照片、按確認，就能把貼文排進時間表，也整理別家動態和菜價。現在用示範資料走完整個流程，還沒有真的發文。

這是 nuva 校園大使 12 月「用 AI 幫火鍋店省時間、找客人」的作品，不是川魚堂的官方網站。

| 先看這兩個 | 適合誰 |
| --- | --- |
| [介紹頁](https://imlenaaa.github.io/chuanyutang-system/) | 想先知道解決什麼問題、怎麼做 |
| [體驗 Demo](https://imlenaaa.github.io/chuanyutang-system/app/) | 想直接動手試，手機和電腦都可以 |

![系統的今天頁：上面是等老闆確認的事，下面是貼文草稿和一週排程](docs/today.jpg)

## 想看什麼，去哪裡看

| 想看什麼 | 去哪裡看 | 會看到 |
| --- | --- | --- |
| 老闆卡在哪裡 | [介紹頁：四個痛點](https://imlenaaa.github.io/chuanyutang-system/#s0) | 訪談裡說的話和公開資料 |
| 怎麼解決 | [介紹頁：做法](https://imlenaaa.github.io/chuanyutang-system/#s8) | 四個痛點各對到一個做法 |
| 整個流程 | [介紹頁：流程](https://imlenaaa.github.io/chuanyutang-system/#s3) | 從一張照片到發出去，點「看完整流程圖」有細節 |
| 每月花多少錢 | [介紹頁：費用](https://imlenaaa.github.io/chuanyutang-system/#cost) | 每月約 700 到 1,550 元，逐項明細點開看，可以打勾試算，官方來源放在最下面 |
| 今天要做什麼 | [Demo：今天](https://imlenaaa.github.io/chuanyutang-system/app/#today) | 手機的主畫面：今天要處理的事，和發文、素材、情報進貨、成效四個大主題 |
| 自動排程發文 | [Demo：排程](https://imlenaaa.github.io/chuanyutang-system/app/#cal) | 兩週的排程，空檔可以一次補滿 |
| 素材收集 | [Demo：照片](https://imlenaaa.github.io/chuanyutang-system/app/#mat)、[題目](https://imlenaaa.github.io/chuanyutang-system/app/#mat:t) | 店家照片，和 12 個主題、62 篇的題目 |
| 競品情報 | [Demo：競品情報](https://imlenaaa.github.io/chuanyutang-system/app/#info) | 別家用的食材、宣傳活動，海巡範圍可以自己改 |
| 時令選菜 | [Demo：時令選菜](https://imlenaaa.github.io/chuanyutang-system/app/#info:s) | 市場菜價漲跌，和店裡的進貨價 |
| 送貨單 | [Demo：送貨單](https://imlenaaa.github.io/chuanyutang-system/app/#slip) | 拍照、核對、存好三步。自動讀單據還沒接上，用範例單據示範 |
| 成效回顧 | [Demo：成效](https://imlenaaa.github.io/chuanyutang-system/app/#res) | 先給下個月的建議，再看圖 |
| LINE 畫面 | [Demo：LINE](https://imlenaaa.github.io/chuanyutang-system/app/#line) | 老闆不開系統，在 LINE 裡怎麼確認（模擬） |
| 哪些還沒接上 | [Demo：串接狀態](https://imlenaaa.github.io/chuanyutang-system/app/#set) | 每一項現在用什麼、還缺什麼 |

## 三分鐘怎麼試

1. 打開 [Demo](https://imlenaaa.github.io/chuanyutang-system/app/#today)，手機點「3 篇貼文等你確認」，電腦看「先看這一篇」，看完內容再按「確認發布」。
2. 到「發文」的[排程](https://imlenaaa.github.io/chuanyutang-system/app/#cal)，剛才那篇變成「已排程」。按「讓系統補滿」，空檔會排進新的草稿。
3. 到「情報進貨」的[送貨單](https://imlenaaa.github.io/chuanyutang-system/app/#slip)，用範例單據試一次。單價糊掉的那格，系統會用小計算出來請你核對。也可以拍自己的單據，自己填數字存起來。
4. 打開 [LINE](https://imlenaaa.github.io/chuanyutang-system/app/#line)（手機在右上角），按「可以這樣試」，選「打一句話」，看「今天宵夜很多人」怎麼變成題目。

在手機上按返回，會先回到大主題，再回到「今天」。

按錯沒關係，資料只存在你自己的瀏覽器。要重來，到「設定」的「店家資料」按「恢復原狀」。

## 哪些是真的，哪些是示範

- 真的：店名、地址、營業時間和 Google 評論裡的提到次數，來自公開頁面，2026/12/24 查看。訪談原話來自 nuva 提供的影片。照片來自川魚堂官網。
- 示範：成效數字、送貨單上的品項和價格、別家店和他們的活動，都是編的，用來看畫面長怎樣。
- 菜價：抓得到農業部「[農產品交易行情](https://data.gov.tw/dataset/8066)」時顯示真的漲跌和日期，抓不到就標「漲跌是示範數字」。
- 還沒接上：AI 寫文章、讀單據，和 IG、FB、Threads、LINE 的帳號。所以不會真的發文，也不會傳訊息給任何人。

## 資料夾

| 位置 | 內容 |
| --- | --- |
| `index.html`、`img/` | 介紹頁 |
| `app/` | 系統 |
| `tools/` | 每天抓菜價的程式 |
| `docs/` | 這份說明用的圖 |
