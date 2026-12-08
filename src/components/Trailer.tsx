"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { Trailer as TrailerConfig } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * トレーラー動画（YouTube ショート）を端末の枠に入れて見せる。
 * 最初は public/ のサムネイルだけを出し、再生ボタンを押したときに初めて YouTube を読み込む。
 * 押すまで YouTube へは通信しない（このサイトは解析タグ・Cookie を置かない方針のため）。
 * 読み込み先は Cookie を減らした youtube-nocookie.com。
 */
export function Trailer({ trailer, className }: { trailer: TrailerConfig; className?: string }) {
  const [playing, setPlaying] = useState(false);
  const src = `https://www.youtube-nocookie.com/embed/${trailer.youtubeId}?autoplay=1&playsinline=1&rel=0`;

  return (
    <figure className={cn("flex flex-col items-center", className)}>
      <div className="w-full rounded-[2.6rem] bg-neutral-900 p-[3.2%] shadow-xl shadow-neutral-900/15 ring-1 ring-neutral-900/10">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[2.1rem] bg-neutral-900">
          {playing ? (
            <iframe
              src={src}
              title={trailer.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 size-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 cursor-pointer focus-visible:outline-none"
              aria-label={`${trailer.title}を再生`}
            >
              <Image src={trailer.poster} alt="" fill sizes="(max-width: 768px) 50vw, 260px" priority className="object-cover" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-neutral-900/75 text-white shadow-lg ring-1 ring-white/20 transition-transform group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-white">
                  <Play className="ml-1 size-7 fill-current" aria-hidden />
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted-foreground">
        {playing ? trailer.title : "再生すると YouTube から読み込みます"}
      </figcaption>
    </figure>
  );
}
