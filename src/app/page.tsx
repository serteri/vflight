import type { Metadata } from "next";
import { Camera, ThumbsUp } from "lucide-react";
import { ButtonStack, Columns, TextBlock, VimeoVideo } from "@/components/Blocks";
import Slideshow from "@/components/Slideshow";
import { business, images, videos } from "@/data/vflight";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <h1 className="sr-only">VFLIGHT SIMULATION: mobile flight simulator in Brisbane</h1>
      <Slideshow photos={images.homeSlides} label="Simulator photos" priority />
      <ButtonStack
        links={[
          { href: "/professional-package", label: "Pilots click here" },
          { href: "/about-joy-flights", label: "Joy flights click here" },
        ]}
      />
      <Columns>
        <TextBlock photo={images.van}>
          <p>
            VFLIGHT SIMULATION is a dynamic flight training solution for licensed and student pilots. Our
            state-of-the-art simulator - built inside a van - offers an unparalleled level of realism with stunning
            graphics and wrap-around view that allows pilots to immerse themselves in the moment as they practice
            procedures. Our simulator can also be hired by aviation enthusiasts to have a fun flying experience.
          </p>
        </TextBlock>
        <TextBlock photo={images.instructor} title="Fly with a certified pilot">
          <p>
            A certified flight instructor will be moderating and supervising every flight to ensure pilots get the most
            benefit out of their practice sessions. We also provide the same service to aviation enthusiasts who book
            for a private joy flight.
          </p>
        </TextBlock>
      </Columns>
      <VimeoVideo video={videos.home} />
      <div className="flex flex-wrap justify-center gap-4 pb-12">
        <a href={business.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <ThumbsUp className="size-4" aria-hidden /> Facebook
        </a>
        <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <Camera className="size-4" aria-hidden /> Instagram
        </a>
      </div>
    </>
  );
}
