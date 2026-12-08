import type { AppLP } from "../types";

// 文言の元: data/listings/fixyourentirelife.json（App Store の説明文。2026-12-08 時点で Play は未公開）
// 画面は fixyourlife リポジトリの素の画面（build/store_screenshots/raw/ja/phone）
// 表現の制約（fixyourlife/CLAUDE.md）: Dan Koe 氏の記事が元であることと、公式アプリではないことを必ず書く。
// Google Play で公開したら stores.googlePlay を足す
const app: AppLP = {
  slug: "fixyourentirelife",
  name: "Fix Your Entire Life",
  tagline: "人生を 1 年のゲームに変える",
  icon: "/apps/fixyourentirelife/icon.webp",
  accent: "#2b56c4",
  screenshots: { style: "device", aspect: 1290 / 2796, cropTop: 0 },
  hero: {
    headline: "人生を見直して、\n1 年のゲームに変える",
    lead: "ドット絵の案内人と会話しながら、自分の人生を見直し、1 年をかけて変えていくための自己管理アプリです。Dan Koe の記事「How to fix your entire life in 1 day」の考え方を、RPG 風の会話劇にしました。",
    screenshots: ["/apps/fixyourentirelife/screens/dialogue.webp", "/apps/fixyourentirelife/screens/quest.webp"],
  },
  features: [
    {
      title: "案内人との会話で、\n記事の考え方を知る",
      body: "案内人が、記事の考え方（行動の目的、アイデンティティ、恐れ、自我の発達段階など）を会話で語ります。記事の全文は「原文を読む」から元の記事で読めます。",
      image: "/apps/fixyourentirelife/screens/dialogue.webp",
    },
    {
      title: "問いに答えて、\n1 日で人生を見直す",
      body: "朝は、いまの不満・なりたくない未来・なりたい自分についての問いに答えます。日中は決めた時刻に通知で問いが届き、夜は 1 日の答えをまとめて、1 年・1 か月・今日の目標に落とし込みます。答えは AI に任せず、自分の言葉で書きます。",
      image: "/apps/fixyourentirelife/screens/question.webp",
    },
    {
      title: "2 日目からは、\n人生をゲームとして進める",
      body: "ビジョンを勝利条件、1 年の目標を使命、1 か月のプロジェクトをボス、毎日の重要なタスクをクエストとして管理します。クエストをこなすと経験値が入り、ボスにダメージを与えます。",
      image: "/apps/fixyourentirelife/screens/quest.webp",
    },
    {
      title: "倒したボスと成果が\n記録に残る",
      body: "毎月ちがうボスが現れ、それぞれが目先の誘惑・先延ばし・他人の目といった「内なる敵」を表します。倒すと、記事の考えをまとめた「教え」のカードと、その月に自分が作った成果が記録に残ります。",
      image: "/apps/fixyourentirelife/screens/record.webp",
    },
  ],
  stores: {
    appStore: "https://apps.apple.com/jp/app/id6842048258",
  },
  notes: [
    "オンボーディング（会話と問いへの回答）は無料です。そのあとのクエスト・ボス・記録の画面を使うには、年額の自動更新サブスクリプションが必要です。初めての方は 7 日間の無料体験があります。",
    "回答と記録は端末の中だけに保存します。アカウント登録なし、広告なし、解析ツールなし。",
    "本アプリは Dan Koe 氏の公式アプリではありません。会話は記事の内容を開発者が要約したものです。医療やカウンセリングの代わりになるものではありません。",
    "iPhone・iPad（iOS 15.0 以降）に対応しています。",
  ],
  links: {
    privacy: "https://privacy-policy-root.vercel.app/fixyourentirelife",
    terms: "https://privacy-policy-root.vercel.app/fixyourentirelife/terms",
    support: "https://privacy-policy-root.vercel.app/fixyourentirelife/support",
  },
  seo: {
    title: "Fix Your Entire Life - 人生を 1 年のゲームに変える",
    description:
      "ドット絵の案内人と会話しながら、自分の人生を見直し、1 年をかけて変えていく自己管理アプリ。Dan Koe の記事「How to fix your entire life in 1 day」の考え方を RPG 風の会話劇にしました。回答と記録は端末の中だけに保存します。",
    ogImage: "/apps/fixyourentirelife/feature-graphic.png",
  },
};

export default app;
