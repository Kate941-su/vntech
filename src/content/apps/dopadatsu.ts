import type { AppLP } from "../types";

// 文言の元: data/listings/dopadatsu.json（Google Play の掲載文。2.0.0 の内容、2026-12-08 取得）
// 画面は dopadatsu リポジトリの素の画面（dopadatsu/build/store_screenshots/raw/iphone/ja。2.0.0）
// 表現の制約（dopadatsu/SPEC.md §19）: 性的な言葉・「NoFap」は使わない。
// 「医療機器ではありません」「効果を保証するものではありません」を必ず載せる
const app: AppLP = {
  slug: "dopadatsu",
  name: "ドパ脱！",
  tagline: "習慣化・スマホ断ちの記録",
  icon: "/apps/dopadatsu/icon.webp",
  accent: "#4a7a49",
  screenshots: { style: "device", aspect: 1320 / 2868, cropTop: 0 },
  hero: {
    headline: "やめたい習慣を、\nドット絵の小坊主と修行。",
    lead: "SNS、ショート動画、ゲーム。「やめたいのに、ついやってしまう」習慣を断った日数を記録して、ゆるく続けるためのアプリです。登録不要、記録はスマホの中だけ。広告はありません。",
    screenshots: ["/apps/dopadatsu/screens/home.webp", "/apps/dopadatsu/screens/levels.webp"],
  },
  features: [
    {
      title: "経験値で、\nドット絵の小坊主が育つ",
      body: "修行した日数、衝動を乗り越えた回数、「今日の修行」で経験値がたまり、小坊主のレベルが上がります。姿は「小坊主」から「悟りの境地」まで 9 つ。リスタートしても経験値は減らず、小坊主が弱くなることもありません。",
      image: "/apps/dopadatsu/screens/levels.webp",
    },
    {
      title: "増やしたい習慣は\n「今日の修行」で",
      body: "散歩 10 分、本を 10 ページ、早く寝る。やめたい習慣の代わりに増やしたい良い習慣を、チェックするだけ。毎日できなくても何も起きません。修行は自分で追加・編集できます。",
      image: "/apps/dopadatsu/screens/home.webp",
    },
    {
      title: "つらい瞬間は\nSOS で切り替え",
      body: "衝動が来たら SOS をタップ。64 秒のボックス呼吸、自分で決めたやめたい理由、代わりにやることのリストで、気持ちを切り替える手助けをします。",
      image: "/apps/dopadatsu/screens/sos.webp",
    },
    {
      title: "振り返りで、\n次はもっと続く",
      body: "カレンダー、ベスト記録、乗り越えた回数、きっかけの TOP3 で自分の傾向がわかります。リスタートしても責めません。ここまでの記録はちゃんと残ります。",
      image: "/apps/dopadatsu/screens/stats.webp",
    },
  ],
  stores: {
    googlePlay: "https://play.google.com/store/apps/details?id=jp.vntech.dopadatsu",
    appStore: "https://apps.apple.com/jp/app/id6828511093",
  },
  notes: [
    "本アプリは医療機器ではありません。効果を保証するものではありません。",
    "広告はありません。買い切りのプレミアムで、小坊主の着せ替え 3 種、修行場の背景 3 種、くわしい統計などが使えます。",
    "アプリロック（生体認証・PIN）、アプリ切り替え画面のぼかし、アイコンの着せ替えで、のぞき見を防げます。通知には習慣の内容がわかる言葉を入れません。",
  ],
  links: {
    privacy: "https://privacy-policy-root.vercel.app/dopadatsu",
    support: "https://privacy-policy-root.vercel.app/dopadatsu/support",
  },
  seo: {
    title: "ドパ脱！ - 習慣化・スマホ断ちの記録",
    description:
      "SNS やショート動画、ゲームなど、やめたい習慣を断った日数を記録するアプリ。経験値でドット絵の小坊主が育ち、「今日の修行」で良い習慣も増やせます。登録不要、記録はスマホの中だけ。広告なし。",
    ogImage: "/apps/dopadatsu/feature-graphic.png",
  },
};

export default app;
