import type { Metadata } from "next";
import { PageTitle } from "@/components/Blocks";
import Slideshow from "@/components/Slideshow";
import { images } from "@/data/vflight";

export const metadata: Metadata = {
  title: "Flight Simulation Gallery",
  description: "Photos of the VFLIGHT mobile flight simulator and van.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageTitle photo={images.homeSlides[4]} intro="The cockpit, the van and our flights.">
        Photo Gallery
      </PageTitle>
      <div className="pb-10">
        <Slideshow photos={images.gallery} label="Photo gallery" thumbnails priority />
      </div>
    </>
  );
}
