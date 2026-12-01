import Image from "next/image";
import Link from "next/link";
import type { Photo, Video } from "@/data/vflight";

/** Centred page title with the short divider used across the site. */
export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page pt-12 text-center sm:pt-16">
      <h1 className="text-3xl uppercase text-brand sm:text-4xl">{children}</h1>
      <div className="mx-auto mt-5 h-px w-12 bg-slate-300" />
    </div>
  );
}

export function Picture({ photo }: { photo: Photo }) {
  return (
    <div className="relative aspect-3/2 w-full bg-slate-100">
      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}

type BlockProps = { photo?: Photo; title?: string; children: React.ReactNode };

export function TextBlock({ photo, title, children }: BlockProps) {
  return (
    <article>
      {photo && <Picture photo={photo} />}
      {title && <h2 className="mt-6 text-xl uppercase text-brand">{title}</h2>}
      <div className="mt-4 space-y-4 leading-relaxed">{children}</div>
    </article>
  );
}

export function Columns({ count = 2, children }: { count?: 1 | 2 | 3; children: React.ReactNode }) {
  const layout = { 1: "max-w-3xl", 2: "md:grid-cols-2", 3: "md:grid-cols-3" }[count];
  return <div className={`container-page grid items-start gap-10 py-10 ${layout}`}>{children}</div>;
}

export function ButtonStack({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div className="container-page flex max-w-2xl flex-col gap-4 py-8">
      {links.map((l) => (
        <Link key={l.href} href={l.href} className="btn btn-primary">
          {l.label}
        </Link>
      ))}
    </div>
  );
}

export function VimeoVideo({ video }: { video: Video }) {
  const shape = {
    portrait: "aspect-9/16 max-w-xs",
    classic: "aspect-4/3 max-w-3xl",
    wide: "aspect-video max-w-3xl",
  }[video.ratio];
  return (
    <div className="container-page py-8">
      <iframe
        src={`https://player.vimeo.com/video/${video.id}?h=${video.hash}&title=0&byline=0&portrait=0&badge=0&dnt=1`}
        title={video.title}
        loading="lazy"
        allow="fullscreen; picture-in-picture"
        allowFullScreen
        className={`mx-auto block w-full ${shape}`}
      />
    </div>
  );
}
