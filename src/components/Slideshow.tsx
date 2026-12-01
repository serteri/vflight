"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/data/vflight";

const arrow = "absolute top-1/2 -translate-y-1/2 bg-black/50 p-2 text-white hover:bg-black/80";

type Props = { photos: Photo[]; label: string; priority?: boolean; thumbnails?: boolean };

export default function Slideshow({ photos, label, priority, thumbnails }: Props) {
  const [index, setIndex] = useState(0);
  const step = (delta: number) => setIndex((i) => (i + delta + photos.length) % photos.length);
  const photo = photos[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className="container-page py-6"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div className="relative mx-auto aspect-3/2 max-w-4xl overflow-hidden rounded-md border border-edge bg-black">
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 960px) 896px, 100vw"
          loading={priority ? "eager" : "lazy"}
          className="object-contain"
        />
        <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={`${arrow} left-2`}>
          <ChevronLeft aria-hidden />
        </button>
        <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${arrow} right-2`}>
          <ChevronRight aria-hidden />
        </button>
      </div>
      <p aria-live="polite" className="mt-3 text-center text-sm tabular-nums">
        {index + 1} / {photos.length}
      </p>
      {thumbnails && (
        <ul className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
          {photos.map((p, i) => (
            <li key={p.src}>
              <button
                type="button"
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className="relative block aspect-3/2 w-full overflow-hidden rounded border-2 border-transparent opacity-60 hover:opacity-100 aria-[current=true]:border-active aria-[current=true]:opacity-100"
              >
                <Image src={p.src} alt="" fill sizes="140px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
