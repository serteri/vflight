import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Picture, TextBlock, VimeoVideo } from "@/components/Blocks";
import PriceBoard from "@/components/PriceBoard";
import RangeMap from "@/components/RangeMap";
import Slideshow from "@/components/Slideshow";
import { business, images, videos } from "@/data/vflight";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const readouts = [
  { value: "225°", label: "Field of view" },
  { value: "4", label: "Debrief cameras" },
  { value: `${business.radiusKm} km`, label: "No-surcharge radius" },
  { value: `${business.minimumAge}+`, label: "Minimum age" },
];

const paths = [
  {
    href: "/professional-package",
    photo: images.proTop,
    title: "For pilots",
    body: "VFR, NVFR and IFR navigation, procedures and preparation for flight tests and proficiency checks.",
    action: "Pilots click here",
  },
  {
    href: "/about-joy-flights",
    photo: images.joy,
    title: "Joy flights",
    body: "Scenic flights, the Realism Package and Fear of Flight sessions for aviation enthusiasts.",
    action: "Joy flights click here",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate">
        <Image src={images.homeSlides[0].src} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="-z-20 object-cover" />
        {/* Phones have text across the full width, so the overlay stays dense there. */}
        <div className="absolute inset-0 -z-10 bg-slate-950/80 sm:bg-transparent sm:bg-linear-to-r sm:from-slate-950/95 sm:via-slate-950/75 sm:to-slate-950/30" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-slate-950/70 to-transparent" />
        <div className="container-page flex min-h-[70svh] flex-col justify-center py-16">
          <h1 className="max-w-2xl text-5xl leading-[0.95] font-bold text-white drop-shadow-sm sm:text-7xl">
            The flight simulator that comes to your door
          </h1>
          <p className="mt-5 max-w-md text-slate-200">
            A cockpit built inside a van, with a certified flight instructor supervising every flight. Based in
            Brisbane.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book-a-session" className="btn bg-blue-600 text-white hover:bg-blue-700">
              Book a session
            </Link>
            <a href="#prices" className="btn border border-white/40 text-white backdrop-blur-sm hover:bg-white/10">
              See pricing
            </a>
          </div>
        </div>
      </section>

      <dl className="border-y border-edge bg-black">
        <div className="container-page grid grid-cols-2 lg:grid-cols-4">
          {readouts.map((r) => (
            <div key={r.label} className="flex flex-col-reverse py-5">
              <dt className="text-xs">{r.label}</dt>
              <dd className="font-display text-4xl font-semibold text-active tabular-nums">{r.value}</dd>
            </div>
          ))}
        </div>
      </dl>

      <div className="container-page grid gap-6 py-16 md:grid-cols-2">
        {paths.map((p) => (
          <article key={p.href} className="card flex flex-col">
            <Picture photo={p.photo} />
            <h2 className="mt-5 text-3xl font-semibold text-ink">{p.title}</h2>
            <p className="mt-2 mb-5">{p.body}</p>
            <Link href={p.href} className="btn btn-primary mt-auto">
              {p.action}
            </Link>
          </article>
        ))}
      </div>

      <section className="border-t border-edge">
        <div className="container-page grid items-center gap-10 py-16 md:grid-cols-2">
          <Picture photo={images.van} />
          <TextBlock title="We come to you">
            <p>
              VFLIGHT SIMULATION is a dynamic flight training solution for licensed and student pilots. Our
              state-of-the-art simulator - built inside a van - offers an unparalleled level of realism with stunning
              graphics and wrap-around view that allows pilots to immerse themselves in the moment as they practice
              procedures. Our simulator can also be hired by aviation enthusiasts to have a fun flying experience.
            </p>
          </TextBlock>
        </div>
        <div className="container-page pb-16">
          <RangeMap />
        </div>
      </section>

      <section id="prices" className="scroll-mt-28 border-t border-edge py-12">
        <h2 className="heading container-page">Booking prices</h2>
        <PriceBoard />
      </section>

      <section className="border-t border-edge">
        <div className="container-page grid items-center gap-10 py-16 md:grid-cols-2">
          <TextBlock title="Fly with a certified pilot">
            <p>
              A certified flight instructor will be moderating and supervising every flight to ensure pilots get the
              most benefit out of their practice sessions. We also provide the same service to aviation enthusiasts who
              book for a private joy flight.
            </p>
          </TextBlock>
          <Picture photo={images.instructor} />
        </div>
      </section>

      <section className="border-t border-edge bg-black py-12">
        <h2 className="heading container-page">Inside the cockpit</h2>
        <Slideshow photos={images.homeSlides} label="Simulator photos" />
        <VimeoVideo video={videos.home} />
      </section>
    </>
  );
}
