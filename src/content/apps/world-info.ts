import type { AppLP } from "../types";

// 文言の元: data/listings/world-info.json（Google Play の掲載文。2 か国を比較する旧版）
// world_info_flutter リポジトリで 2.0（地図・ランキング・クイズ）に作り直し中。
// 2.0 がストアに出て掲載文・スクショが変わったら、取り込み直して書き直す
// スクショはストア画像（英語）しかないため card 表示
const app: AppLP = {
  slug: "world-info",
  name: "World Info",
  tagline: "230 か国の情報を比較",
  icon: "/apps/world-info/icon.webp",
  accent: "#1d6aa8",
  screenshots: { style: "card", aspect: 1080 / 2280, cropTop: 0.11 },
  hero: {
    headline: "230 か国を、\n2 つ並べて比べる",
    lead: "230 か国の情報をすぐに調べて、2 つの国を並べて比べられるアプリです。首都・通貨・面積・人口などの違いがひと目でわかります。旅行する人にも、学生にも、世界に興味がある人にも。",
    screenshots: ["/apps/world-info/screenshots/01.webp", "/apps/world-info/screenshots/04.webp"],
  },
  features: [
    {
      title: "2 つの国を\n並べて比較",
      body: "2 つの国を並べて、首都・通貨・面積・人口などの違いを比べられます。それぞれの国のヒントも表示します。",
      image: "/apps/world-info/screenshots/04.webp",
    },
    {
      title: "230 か国から\n名前で探せる",
      body: "230 か国の中から、比べたい国を選べます。国の名前を入力して絞り込めます。",
      image: "/apps/world-info/screenshots/02.webp",
    },
    {
      title: "為替レートを\nすぐに確認",
      body: "Google Finance のページから、2 か国の為替レートをすぐに見られます。各国の通貨コードを覚える必要はありません。",
    },
  ],
  stores: {
    googlePlay: "https://play.google.com/store/apps/details?id=com.worldinfo.app",
  },
  notes: ["無料で使えます（広告を表示します）。", "Android 向けのアプリです。"],
  links: {
    privacy: "https://privacy-policy-root.vercel.app/world-info",
    terms: "https://privacy-policy-root.vercel.app/world-info/terms",
    support: "https://privacy-policy-root.vercel.app/world-info/support",
  },
  seo: {
    title: "World Info - 230 か国の情報を比較",
    description:
      "230 か国の情報をすぐに調べて、2 つの国を並べて比べられるアプリ。首都・通貨・面積・人口などの違いや、2 か国の為替レートを確認できます。",
  },
};

export default app;
