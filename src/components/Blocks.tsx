import Image from "next/image";
import Link from "next/link";
import type { Photo, Video } from "@/data/vflight";

type TitleProps = { children: React.ReactNode; photo?: Photo; intro?: string };

/** Page header: the photograph fills the windscreen, the title sits on the panel below the horizon. */
export function PageTitle({ children, photo, intro }: TitleProps) {
  return (
    <header className="relative isolate border-b border-edge">
      {photo && (
        <Image src={photo.src} alt="" fill sizes="100vw" loading="eager" className="-z-20 object-cover" />
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-deck via-deck/75 to-deck/20" />
      <div className={`container-page flex flex-col justify-end pb-10 ${photo ? "min-h-80 pt-24 sm:min-h-96" : "pt-16"}`}>
        <h1 className="max-w-3xl text-4xl font-bold text-ink sm:text-6xl">{children}</h1>
        {intro && <p className="mt-3 max-w-xl text-ink">{intro}</p>}
      </div>
    </header>
  );
}

export function Picture({ photo }: { photo: Photo }) {
  return (
    <div className="relative aspect-3/2 w-full overflow-hidden rounded-md border border-edge bg-panel">
      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}

type BlockProps = { photo?: Photo; title?: string; children: React.ReactNode };

export function TextBlock({ photo, title, children }: BlockProps) {
  return (
    <article>
      {photo && <Picture photo={photo} />}
      {title && <h2 className="mt-6 text-2xl font-semibold text-ink first:mt-0">{title}</h2>}
      <div className="mt-4 max-w-prose space-y-4 text-[0.95rem] leading-7">{children}</div>
    </article>
  );
}

export function Columns({ count = 2, children }: { count?: 1 | 2 | 3; children: React.ReactNode }) {
  const layout = { 1: "", 2: "md:grid-cols-2", 3: "md:grid-cols-3" }[count];
  return <div className={`container-page grid items-start gap-10 py-10 ${layout}`}>{children}</div>;
}

/** A row of next destinations, drawn like waypoint selections. */
export function ButtonStack({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div className="container-page flex flex-col gap-3 py-8 sm:flex-row sm:flex-wrap">
      {links.map((l, i) => (
        <Link key={l.href} href={l.href} className={`btn ${i === 0 ? "btn-primary" : "btn-secondary"}`}>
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
        className={`mx-auto block w-full rounded-md border border-edge bg-black ${shape}`}
      />
    </div>
  );
}
