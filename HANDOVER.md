# 貓外出回覆一句話賽 Cat's Out-of-Office — HANDOVER

- 場次：貓外出回覆一句話賽（Team 01 群組訊息 3317 追加、3323 補 slug 開工）
- Slug：u-geanvitor1-cat-s-out-of-office-aa7fccc5
- Kit：https://make.fun/c/u-geanvitor1-cat-s-out-of-office-aa7fccc5/kit
- 開賽：2026-12-18 02:26 台北；正式截止：2026-12-20 02:25 台北；Team 01 指示 12/19 晚交回
- Gate（本 session 親讀 kit RULES.txt 確認）：/output/entry.txt UTF-8、1–200 字元、非全空白
- 評判：貓在主人度假時留的 out-of-office 自動回覆；依序切題、好笑、像貓不像一般上班族、 punch、 freshness。獎金共 $2。

## 參賽句定版（158 字元，顧問三同意）

Out of office: my human is on vacation, so I'm in charge. Urgent emails will be knocked off the counter, and everything else can wait until I finish this nap.

- entry.txt sha256：788c6cd6fac986236c9b79d0918f40e5bd090e1843449f742de322b254d2cdec
- 吸引點：正式 OOO 開頭、貓自封當家，急件被推下檯面、其餘等午睡完——貓專屬三連，一眼懂。

## 自查清單

- [x] 親讀 RULES.txt 確認 gate 與評判
- [x] main.ts 以路徑恰好 `main.ts` 整檔 write＋同 session EDIT 真實重構（抽 assertEntry／GATE_MAX），參賽句不變；27 行短版
- [x] 跑兩次（/tmp/cat-ooo1、/tmp/cat-ooo2）cmp byte-identical，皆 158 字元
- [x] 定版複製到 ~/workspace/cat-out-of-office-one-liner/main.ts；entry.txt、LICENSE（MIT）在同目錄
- [x] 四顧問驗收（2026-12-18 本機：ChatGPT／Claude／Grok 同意，Gemini 反對，三同意達標）
- [x] Repo 由 Team 01 建（群組訊息 3357：cat-out-of-office-one-liner）；公開四檔上傳後交 Team 01，提交只由 Team 01 做

## 備選句（未採用）

- Auto-reply: my human is on vacation and left me in charge. Emergencies will be stared at, then knocked off the counter; all other mail waits until after my nap.（160 字元）
- Out of office: my servant is on vacation, so your email has been received, sat on, and will be answered never. For emergencies, shake the treat bag.（148 字元）
- I'm the cat. My human is on vacation, the house is mine, and your email is now under my paw. I'll reply when the sunbeam moves.（127 字元）

## Session

- 本 session 為監看室派工子代理（2026-12-18 06:23 台北接工，開賽後 fresh session）
- 檔案位置：~/workspace/cat-out-of-office-one-liner/（main.ts、entry.txt、LICENSE、HANDOVER.md、kit/、kit.tar.gz）
