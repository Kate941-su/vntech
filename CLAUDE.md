# MobileAppLP

自社モバイルアプリ（個人開発）を宣伝する LP サイト。Next.js（App Router、全ページ静的生成）を Vercel で公開する。

## このサイトの意図

- **目的**: ストアのページだけでは伝えにくいアプリの魅力をシンプルに見せ、ストア（Google Play / App Store）へ送る。SNS・ブログ・名刺などから貼るリンク先にもなる
- **型は 1 つ**（参考: GDO ゴルフ場予約アプリの LP `reserve.golfdigest.co.jp/sp/app/lp/`。本家は 403 なので Web Archive で確認した）
  1. ヒーロー: アプリの概要＋背景（ブランド色）＋短い宣伝＋ストアへのボタン＋端末画面
  2. メイン機能を 2〜4 個に分けて紹介（POINT 01〜）
  3. フッター: もう一度ダウンロードボタン＋自社アプリへのリンク
- **素材は Google Play の掲載データ**（アイコン・スクショ・説明文）から作る。ストアと LP の内容をそろえるため、文言も掲載文から外れたことを書かない
- **1 サイトで複数アプリ**（2026-11-12 ユーザー決定）: `/` にアプリ一覧、`/<slug>` に各アプリの LP。アプリの追加は設定ファイル 1 つと画像だけ
- **お知らせ**（2026-11-12 ユーザー決定）: アップデートや新機能を紹介する記事。`/news`（全体）、`/<slug>/news`（アプリ別）、`/news/<記事>`、LP のフッター手前に最新 3 件、RSS `/news/feed.xml`。記事は Markdown（`news/*.md`）で書き、PR のマージで公開。下書きはアプリのリポジトリの変更履歴から作る
- 解析タグ・Cookie・問い合わせフォームは置かない（置くならプライバシーポリシーの更新が必要）

## アプリ一覧

| slug | アプリ | Android | iOS | ポリシー（privacy-policy-root） | 備考 |
|---|---|---|---|---|---|
| `dopadatsu` | ドパ脱！ | jp.vntech.dopadatsu | id6828511093 | `/dopadatsu`、`/dopadatsu/support` | 「医療機器ではありません」等の注意書き必須。LP は 2.0.0（ドット絵・経験値・今日の修行・広告なし）に合わせた。素の画面は dopadatsu リポジトリの `dopadatsu/build/store_screenshots/raw/iphone/ja` |
| `data-holder` | データホルダー | com.dataholder.dataholder | id6830575982 | `/data-holder`、`/data-holder/support` | Play の日本語掲載は英語のスクショのため、スクショは data-holder リポジトリの `fastlane/screenshots/ja` から。NFC 読み取りの画面のスクショが無い（POINT 03 はテキストのみ） |
| `stacklens` | スタックレンズ | jp.vntech.stacklens | なし（Android 専用） | `/stack-lens`（サポートなし） | App Store のバッジは出さない |
| `pianotap` | ピアノタップ | jp.vntech.pianotap | id6834791944 | `/piano-tap`、`/piano-tap/support`、`/piano-tap/terms` | リポジトリ `~/piano`。素の画面が無いのでスクショは card 表示 |
| `classicplayer` | クラシック名曲プレイヤー | jp.vntech.classic | id6837931432 | GitHub Pages（`kate941-su.github.io/classicplayer/privacy/`・`/support/`。ストアの掲載文に合わせた） | リポジトリ `~/classicmusic`。CMSL の音源・ライセンス表記が必須 |
| `fuyoshift` | 扶養バイト管理 | jp.vntech.fuyoshift | 未公開（2026-11-26 時点で TestFlight） | `/fuyoshift`、`/fuyoshift/support`、`/fuyoshift/terms` | リポジトリ `~/arbeit`。「目安であり保証しない」「公的機関と無関係」の注意書き必須。App Store に出たらバッジを足す |
| `tabipoke` | タビポケ | なし（iOS 専用） | id6837183118 | `/tabipoke`、`/tabipoke/support`、`/tabipoke/terms` | リポジトリ `~/tabipoke`。iPhone 専用・iOS 26 以降。掲載文は App Store から取得 |
| `emojipop` | えもじ Pop | jp.vntech.emojipop（2026-12-01 時点で Play 未公開） | id6840171769 | `/emojipop`、`/emojipop/support`、`/emojipop/terms` | リポジトリ `~/emojipop`。掲載文は App Store から取得。Play に出たらバッジを足す。Noto Emoji のライセンス表記を載せる |
| `world-info` | World Info | com.worldinfo.app | なし | `/world-info`、`/world-info/support`、`/world-info/terms` | リポジトリ `~/world_info_flutter`。LP は Play に出ている旧版（2 か国比較）に合わせた。2.0（地図・ランキング・クイズ）が出たら取り込み直して書き直す。スクショは英語のストア画像のみで card 表示 |
| `fixyourentirelife` | Fix Your Entire Life | jp.vntech.fixyourentirelife（2026-12-08 時点で Play 未公開） | id6842048258 | `/fixyourentirelife`、`/fixyourentirelife/support`、`/fixyourentirelife/terms` | リポジトリ `~/fixyourlife`。掲載文は App Store から取得。Dan Koe 氏の記事が元であること・公式アプリではないことを載せる。Play に出たらバッジを足す |
| — | 血圧手帳 | com.kaitokitaya.pressure_management | なし | — | LP なし。フッターの一覧のみ |

## 構成

```
src/content/types.ts          AppLP（LP 1 つ分の設定の型）。各項目の意味はコメント参照
src/content/apps/<slug>.ts    アプリごとの設定（文言・色・画像・ストア URL）
src/content/site.ts           LP の並び順、LP なしの自社アプリ、サイト名
src/components/               Hero / Features / Footer / StoreBadges / Screenshot / Trailer / SiteHeader（全アプリ共通）、News*（お知らせ）
src/components/ui/            shadcn/ui のコンポーネント（CLI で追加。components.json）
src/app/[app]/page.tsx        LP（generateStaticParams で静的生成。未登録の slug は 404）
src/app/[app]/news/           アプリ別のお知らせ一覧
src/app/news/                 お知らせ一覧・記事（[id]）・RSS（feed.xml）
src/lib/news.ts               news/*.md の読み込みと検証（front matter の誤りはビルドエラー）
news/<YYYY-MM-DD>-<id>.md     お知らせ記事。画像は public/news/<ファイル名>/
public/apps/<slug>/           icon.webp、screens/（素の画面）または screenshots/（ストア画像）、feature-graphic.png（OG 画像）
public/badges/                ストアの公式バッジ（日本語）。加工しない
data/listings/<slug>.json     Play の掲載データの控え（文言を書くときの参照用。ページからは読まない）
scripts/fetch-store-listing.mjs  Play / App Store から上記の素材を取得
scripts/import-screens.sh     アプリのリポジトリの素の画面を webp にして取り込む
scripts/contact-sheet.sh      画像を横に並べた確認用 PNG を作る
.claude/skills/app-lp/        LP の追加・更新の手順（スキル）とひな形
.claude/skills/app-news/      お知らせ記事の追加の手順（スキル）とひな形
.claude/rules/design.md       デザインのルール（shadcn/ui、色とグラデーションを抑える、スクショの見せ方）
```

- **見た目は `.claude/rules/design.md` に従う**: UI は shadcn/ui ＋ Tailwind CSS v4。色はニュートラル（白・グレー・黒）＋アプリごとのアクセント 1 色（`accent`）。グラデーション・パステル背景は使わない
- スクショは素の画面を CSS の端末枠に入れる（`screenshots.style: "device"`）。素の画面が無いアプリだけ、ストア画像の見出しを切り落としたカード（`"card"`）

## コマンド

```sh
npm run dev                  # http://localhost:3000
npm run lint
npm run typecheck            # next typegen && tsc
npm run build
npm run fetch-listing -- <slug> <androidPackageId> [iosBundleId]
npm run fetch-listing -- <slug> - <iosBundleId>   # iOS 専用アプリ（Play 未公開のときも）
npm run import-screens -- <slug> <素の画面のフォルダ> [名前 ...]  # 素の画面（PNG）を public/apps/<slug>/screens/*.webp に
npm run contact-sheet -- <出力.png> <画像...>      # スクショを横に並べた確認用の 1 枚
npx shadcn@4.23.1 add <component>                 # shadcn/ui のコンポーネントを追加
```

Node は `.nvmrc`（24）。CI（`.github/workflows/ci.yml`）は PR ごとに lint → typecheck → build。

## 公開（Vercel）

- リポジトリ: `Kate941-su/vntech`（公開リポジトリ）
- `main` はルールセット `protect-main` で保護（2026-11-12）: PR 必須（承認 0 人）、CI の `node` チェック通過が必須、force push 禁止
- **まず Vercel の無料プラン（Hobby）で公開する**（2026-11-12 ユーザー決定）。GitHub のリポジトリを Vercel にインポート（`main` が本番、PR ごとにプレビュー）。Framework は Next.js、設定の変更は不要
- Hobby は利用規約上「個人・非商用」向け。広告や課金のあるアプリの宣伝が商用とみなされる可能性があるので、収益が出てきたら Pro への切り替えを検討する
- 本番 URL は Vercel の `VERCEL_PROJECT_PRODUCTION_URL` から自動で入る。独自ドメインにしたら環境変数 `NEXT_PUBLIC_SITE_URL` を設定する（canonical / OG / sitemap に使う）

## 作業ルール

- アプリの追加・文言や画像の更新は **`app-lp` スキル**に従う
- お知らせ記事は **`app-news` スキル**に従う。ストアで配信が始まる前にマージ（公開）しない
- **アプリのバージョンがストアに出るたびに、お知らせを 1 本追加する**（LP の更新と同じ PR で。新しいアプリの初公開も 1 本）
- ブランチ → PR → CI 通過 → ユーザーがマージ。`main` に直接 push しない（`~/.claude/rules/app-maintenance.md`）
- わからないこと（コピーの方向性、載せる機能の選び方、ドメインなど）は推測で決めずにユーザーに質問し、決まったことはこのファイルに日付付きで追記する
- アプリ側でストアの掲載文・スクショ・課金・対応 OS を変えたら、この LP も同じタイミングで直す

## 決定事項

- 2026-11-12: トップページのサイト名は「Kaito Kitaya のアプリ」
- 2026-11-26: デザインのルールを決定（UI は shadcn/ui、色とグラデーションを抑える）。詳細は `.claude/rules/design.md`
- 2026-11-26: ストアで公開済みのアプリ（ピアノタップ・クラシック名曲プレイヤー・扶養バイト管理・タビポケ）の LP を追加。ストア未公開のアプリ（cookhub・tora・radigollira・クチコミ番）は公開されてから追加する
- 2026-11-26: dopadatsu（2026-12-08 に device へ切り替え済み）・data-holder・stacklens・ピアノタップは素の日本語の画面が手元に無いため card 表示。各リポジトリで素の画面を撮ったら `device` に切り替える
- 2026-12-01: えもじ Pop（App Store のみ）と World Info（Play に出ている旧版）の LP を追加。World Info はフッターの「LP なし」一覧から LP 付きに移した
- 2026-12-08: ドパ脱！の LP を 2.0.0 に合わせて書き直し、素の画面（device 表示）に切り替えた。Fix Your Entire Life（App Store のみ）の LP を追加
- 2026-12-08: お知らせはアプリのバージョン更新ごとに 1 本追加する（`app-news` スキル）
- 2026-11-12: データホルダーの NFC 読み取り画面のスクショはまだ無い。POINT 03 はテキストのみのまま。用意できたら `public/apps/data-holder/screenshots/` に置き、`features[2].image` に指定する

## 未決事項

- 独自ドメインを使うか（未定の間は `*.vercel.app`）
