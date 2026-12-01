import type { AppLP } from "../types";

// 文言の元: data/listings/emojipop.json（App Store の説明文。2026-12-01 時点で Play は未公開）
// 画面は emojipop リポジトリの素の画面（build/store_screenshots/raw/ja/phone）
// Google Play で公開したら stores.googlePlay を足す
const app: AppLP = {
  slug: "emojipop",
  name: "えもじ Pop",
  tagline: "なぞって消す絵文字パズル",
  icon: "/apps/emojipop/icon.webp",
  accent: "#1f6f54",
  screenshots: { style: "device", aspect: 1290 / 2796, cropTop: 0 },
  hero: {
    headline: "好きな絵文字 5 体で、\nなぞって消すパズル",
    lead: "びんの中に落ちてくる絵文字を、指でなぞってつないで消す落ちものパズルです。60 秒でどこまで点を伸ばせるかを競います。オフラインですべて遊べて、アカウント登録はいりません。",
    screenshots: ["/apps/emojipop/screens/home.webp", "/apps/emojipop/screens/game.webp"],
    // 公式トレーラー（https://youtube.com/shorts/8el-SRn9mgg）。サムネイルは YouTube のものを 9:16 に切り出した
    trailer: {
      youtubeId: "8el-SRn9mgg",
      title: "えもじ Pop 公式トレーラー",
      poster: "/apps/emojipop/trailer-poster.webp",
    },
  },
  features: [
    {
      title: "同じ絵文字を\nなぞってつなぐ",
      body: "同じ絵文字を 3 個以上なぞってつなぎ、指を離すと消えます。7 個以上つなぐと爆弾ができ、続けて消すとコンボで得点が伸びます。合わせて 50 個消すとフィーバータイムです。",
      image: "/apps/emojipop/screens/game.webp",
    },
    {
      title: "リーダーごとに\n違うスキル",
      body: "デッキの 1 体目がリーダーです。リーダーを消すとゲージがたまり、スキルが使えます。盤面の中央を大きな円で消す「ねこパンチ」など、12 体それぞれに違うスキルがあります。",
      image: "/apps/emojipop/screens/skill.webp",
    },
    {
      title: "組み合わせで\n遊び方が変わる",
      body: "盤面に落ちてくるのは、あなたが選んだ 5 種類の絵文字です。動物・果物・海・顔のグループを 2 体・3 体そろえると、コンボの受付時間が長くなるなどの効果が出ます。得点の倍率を直接上げる効果はありません。",
      image: "/apps/emojipop/screens/deck.webp",
    },
    {
      title: "遊んで集めて、\nスキルを育てる",
      body: "絵文字はコインで解放するか、実績を達成すると手に入ります。スキルのレベルは、コインに加えて「その絵文字をデッキに入れて遊んだ回数」が条件です。ガチャはありません。",
      image: "/apps/emojipop/screens/detail.webp",
    },
  ],
  stores: {
    appStore: "https://apps.apple.com/jp/app/id6840171769",
  },
  notes: [
    "無料で遊べます。1 回遊ぶとライフを 1 つ使います（最大 5 つ。10 分で 1 つ回復し、コインでまとめて回復することもできます）。",
    "iPhone・iPad（iOS 15.0 以降）に対応しています。日本語と英語に対応しています。",
    "絵文字の画像には Noto Emoji（Apache License 2.0）を使っています。",
  ],
  links: {
    privacy: "https://privacy-policy-root.vercel.app/emojipop",
    terms: "https://privacy-policy-root.vercel.app/emojipop/terms",
    support: "https://privacy-policy-root.vercel.app/emojipop/support",
  },
  seo: {
    title: "えもじ Pop - なぞって消す絵文字パズル",
    description:
      "びんの中に落ちてくる絵文字を、指でなぞってつないで消す落ちものパズル。好きな絵文字 5 体でデッキを組み、リーダースキルとグループ効果で 60 秒のハイスコアを目指します。オフラインで遊べて、ガチャはありません。",
    ogImage: "/apps/emojipop/feature-graphic.png",
  },
};

export default app;
