---
name: app-lp
description: 自社モバイルアプリの宣伝 LP（このリポジトリの /<slug> ページ）を追加・更新する。Google Play の掲載データ（アイコン・スクショ・説明文）を取り込み、「ヒーロー＋ストアボタン → 機能 2〜4 個 → フッターで再ダウンロード＋自社アプリ一覧」の型で作る。「〇〇の LP を作って」「新しいアプリを LP に追加」「LP の文言・画像を更新」「ストアの掲載を変えたので LP も直して」と言われたときに使う。
---

# アプリの LP を追加・更新する

見た目のルール（shadcn/ui、ニュートラル＋アクセント 1 色、グラデーション禁止、スクショの見せ方）は [.claude/rules/design.md](../../rules/design.md)。必ず先に読む。

ページの型は 1 つだけ。アプリごとの違いは `src/content/apps/<slug>.ts`（設定）と `public/apps/<slug>/`（画像）に閉じ込め、コンポーネントは触らずに済むようにする。

## ページの型（参考: GDO ゴルフ場予約アプリの LP）

| # | セクション | 中身 | 設定のキー |
|---|---|---|---|
| 1 | ヒーロー | アイコン＋アプリ名＋一言 / 対応端末 / 見出し（2 行）/ 短い宣伝文（2〜3 文）/ ストアのバッジ / 右に端末画面 1〜2 枚。白地 | `hero` `accent` `stores` |
| 2 | 機能 | `POINT 01`〜`04`。カードの中に見出し（2 行）＋本文（2〜3 文）＋スクショ（薄いグレーのパネル）。左右交互 | `features`（2〜4 個） |
| 3 | フッター | アイコン＋名前＋バッジをもう一度 / 注意書き / ほかの自社アプリ一覧 / ポリシー・サポートへのリンク / 商標表記 | `notes` `links`、一覧は `src/content/site.ts` |

参考サイトにある動画・クーポン・SNS リンクは入れていない（必要になったらユーザーに確認して型ごと拡張する）。

## 新しいアプリを追加する手順

1. **ブランチ**: `git branch --show-current` を確認し、`main` なら `feat/lp-<slug>` を切る
2. **掲載データの取り込み**
   ```sh
   npm run fetch-listing -- <slug> <androidPackageId> [iosBundleId]
   npm run fetch-listing -- <slug> - <iosBundleId>   # iOS 専用アプリ（App Store から取る）
   ```
   - `public/apps/<slug>/icon.webp` と `screenshots/NN.webp`、`data/listings/<slug>.json`（タイトル・説明文・App Store の URL）ができる
   - package ID / bundle ID はアプリのリポジトリの `android/app/build.gradle*`（`applicationId`）と `ios/Runner.xcodeproj/project.pbxproj`（`PRODUCT_BUNDLE_IDENTIFIER`）で確認できる。Play の開発者ページ（`site.googlePlayDeveloper`）でもよい
   - Play が `404` で止まるのは Play で未公開のとき。App Store に出ていれば `- <iosBundleId>` で取り込み、`stores.googlePlay` は書かない（公開されたら足す、と設定ファイルにコメントを残す）
   - アプリのリポジトリの CLAUDE.md で、作り直し中・未公開などの状況と、表現の制約を確認する。LP は**いまストアに出ている版**に合わせる
3. **スクショを選ぶ**（取り込んだ画像を目で見て確認する）
   ```sh
   npm run contact-sheet -- <出力.png> public/apps/<slug>/screenshots/*.webp   # 横に並べた 1 枚を作って Read で見る
   npm run import-screens -- <slug> <素の画面のフォルダ> [名前 ...]            # 素の画面を screens/<名前>.webp に変換。aspect も表示
   ```
   - まずアプリのリポジトリに**素の画面**（`build/store_screenshots/raw/.../ja/phone/*.png` など）があるか探す。あれば `import-screens` で `public/apps/<slug>/screens/` に取り込み、`screenshots.style: "device"` にする（design.md §3）。ストアから取った `screenshots/` は使わないので消す。LP で使わない画面も消す
   - 日本語のフィーチャーグラフィックはアプリのリポジトリの `fastlane/metadata/android/ja-JP/images/featureGraphic.png` にあることが多い（`seo.ogImage` に使う）
   - Play はスマホ用とタブレット用が混ざって返る。スマホ用の分だけ残して、ほかは消す
   - 日本語の掲載に英語の画像しかない場合は、アプリのリポジトリ（`fastlane/screenshots/ja` や `store/play/ja`）から日本語版を持ってくる。`sips -s format png -Z 1600` で縮小
   - 機能紹介に使う画像が無い機能は、`image` を省くとテキストだけのブロックになる（できれば画像を用意してもらう）
4. **設定ファイルを書く**: [template.ts](template.ts) を `src/content/apps/<slug>.ts` にコピーして埋める
   - `accent`: アイコンの主な色から 1 色。白地で文字が読める濃さにする（明るい色は暗くする）
   - `screenshots.aspect`: 画像の 幅 / 高さ（Play: `1080 / 1920`、iPhone 6.9": `1320 / 2868`、Android の素の画面: `1080 / 2400` など。実物を ffprobe で確認）
   - `screenshots.cropTop`（card のときだけ）: スクショ上部の見出しを隠す割合（見出しが 1 行なら 0.18、サブ見出し付きなら 0.22〜0.27）。端末の上端が少し見える値にする
   - `stores`: App Store に無いアプリ（Android 専用など）は `appStore` を書かない → バッジが出ない
   - `links`: プライバシーポリシー・サポートは `https://privacy-policy-root.vercel.app/<name>`（そのリポジトリの `policies/` `support/` にある名前。slug と違うことがある。例: stacklens → `stack-lens`）。`curl -o /dev/null -w '%{http_code}'` で 200 を確認してから書く
   - `seo.ogImage`: 日本語のフィーチャーグラフィック（1024x500）があれば `public/apps/<slug>/feature-graphic.png` に置いて指定。無ければ省略（アイコンになる）
   - **トレーラー動画**（YouTube ショート）があれば `hero.trailer` に書く。ヒーローの手前の端末が動画になる（スクショは 2 枚目だけ奥に出る）。サムネイルは自前で用意し、再生ボタンを押すまで YouTube へ通信しない（Cookie を置かない方針のため。読み込み先は youtube-nocookie.com）
     ```sh
     curl -s -o /tmp/yt.jpg https://i.ytimg.com/vi/<ID>/maxresdefault.jpg          # 1280x720。縦長の動画は左右がぼかしの帯
     ffmpeg -v error -y -i /tmp/yt.jpg -vf "crop=404:720:438:0" /tmp/poster.png     # 中央の 9:16 を切り出す
     cwebp -quiet -q 82 /tmp/poster.png -o public/apps/<slug>/trailer-poster.webp
     ```
5. **登録**: `src/content/site.ts` の `apps` に import して加える（並び順＝表示順）。LP を作らないアプリは `externalApps` に入れるだけ（`externalApps` にあったアプリに LP を作ったら、そこからは消す）
6. **確認**: `npm run lint && npm run typecheck && npm run build`、`npx next start` で PC 幅とスマホ幅を目視
   - ヘッドレス Chrome はウィンドウを約 500px 未満にできない。スマホ幅は 390px の iframe を並べた HTML を撮る
     ```sh
     CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
     "$CH" --headless=new --hide-scrollbars --window-size=1280,3600 --screenshot=<出力.png> http://localhost:3000/<slug>
     # スマホ幅: <iframe src="http://localhost:3000/<slug>" width=390 height=2400> を並べた HTML を --virtual-time-budget=4000 で撮る
     ```
7. **公開のお知らせを書く**（`app-news` スキル。初公開の記事 `news/<日付>-<slug>-release.md`）
8. **CLAUDE.md の「アプリ一覧」表を更新**し、コミット → push → PR（マージはユーザー）

## バージョンが上がったとき（既存の LP の更新）

アプリの新しいバージョンがストアに出たら、LP とお知らせを同じ PR で更新する。

1. ストアの掲載文を取り込み直す（`npm run fetch-listing -- <slug> ...`）。`git diff data/listings/<slug>.json` で変わった文言を確認する。取り込みで `screenshots/` が置き換わるので、`device` 表示のアプリは不要になった `screenshots/` を消す
2. 画面が変わっていれば、アプリのリポジトリの素の画面を `import-screens` で取り込み直す。フィーチャーグラフィックやアイコンが変わっていれば差し替える
3. `src/content/apps/<slug>.ts` の見出し・宣伝文・機能・注意書き（課金・広告の有無など）を新しい掲載文に合わせる。無くなった機能や、変わった無料／有料の範囲を残さない
4. **お知らせを 1 本追加する**（`app-news` スキル。バージョン更新ごとに必ず）
5. 確認（下の手順 6）→ PR

## 文言のルール

- 元ネタは `data/listings/<slug>.json` の説明文。**書いていない機能・数字・効果を足さない**
- ヒーローの見出しは 2 行、20 字前後。改行位置は `\n` で指定（文節の切れ目で）
- 宣伝文・機能の本文は 2〜3 文。「です・ます」。煽り（「最強」「今すぐ」）は使わない
- アプリ側の表現の制約を守る（例: ドパ脱は「医療機器ではありません」「効果を保証するものではありません」を必ず載せ、性的な言葉・「NoFap」を使わない。各アプリの SPEC / CLAUDE.md を確認）
- 課金・広告の有無は `notes` に正直に書く
- ストアの掲載文を変えたら LP も直す（`npm run fetch-listing` で取り込み直して差分を見る）

## やらないこと

- ストアのバッジの色・形を変えない、自作しない（Apple / Google のガイドラインで公式画像を使う決まり。`public/badges/` の公式画像を使う）
- 解析タグ・Cookie を入れない（入れるならプライバシーポリシーの更新が必要。ユーザーに確認）
- アプリごとに別コンポーネントを作らない。型で表せない要望は、まず `AppLP` 型の拡張で対応できないか考える
