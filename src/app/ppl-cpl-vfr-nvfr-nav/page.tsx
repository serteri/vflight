import type { Metadata } from "next";
import { ButtonStack, Columns, PageTitle, TextBlock, VimeoVideo } from "@/components/Blocks";
import Slideshow from "@/components/Slideshow";
import { images, videos } from "@/data/vflight";

export const metadata: Metadata = {
  title: "PPL & CPL VFR / NVFR Navigation",
  description: "Realistic VFR and night VFR navigation practice using photogrammetric scenery.",
  alternates: { canonical: "/ppl-cpl-vfr-nvfr-nav" },
};

export default function VfrNavigationPage() {
  return (
    <>
      <PageTitle photo={images.vfrCockpit} intro="Day and night visual navigation over photogrammetric scenery.">
        PPL &amp; CPL VFR/NVFR Navigation
      </PageTitle>
      <Slideshow photos={images.vfrSlides} label="Real life and simulator comparison" priority />
      <p className="text-center">Please check the slide show above for real life to simulation comparison</p>
      <VimeoVideo video={videos.vfr} />
      <Columns>
        <TextBlock photo={images.vfrCockpit} title="Simulation matches reality!">
          <p className="font-semibold">First simulator that offers realistic VFR practice</p>
          <p>
            Utilising photogrammetric maps of MSFS2020 and incorporating that into our system, we are able to offer
            realistic VFR and Night VFR flight practices for licensed and student pilots. All of the reference points on
            VTC, VNC and WAC charts are visible and identifiable along with satellite topography, 3D buildings, roads,
            landmarks and much more. What pilots would see at a given location whilst flying our simulator is almost the
            same as what they would see from a real flight!
          </p>
        </TextBlock>
        <TextBlock photo={images.vfrMap} title="What can pilots practise?">
          <p>
            Short answer, EVERYTHING! Including NIGHT VFR! Pilots can prepare a flight plan just like they do in real
            life, have their route plotted on a map with leg times and ground speed calculations (we can set the wind
            direction/speed matching the flight plan for accurate ground speed and deviation) and they can fly that
            route in our simulator just like they do in real life (Time -&gt; Map -&gt; Ground). Pilots can even
            practice lost procedure! Even smallest towns and features are clearly identifiable to surprise you about how
            real it feels. With 225 degrees field of view, pilots feel completely immersed with exceptional situational
            awareness, and practice navigation with the FRACTION OF THE COST OF A REAL FLIGHT!
          </p>
        </TextBlock>
      </Columns>
      <Columns count={1}>
        <TextBlock title="Advantages over other simulators">
          <p>
            Almost all other high end flight simulator systems are using Plausible World Model which is an
            auto-generated scenery where buildings and the picture of the ground don&apos;t necessarily match up to
            buildings and the look of the real world. At VFLIGHT, we use life-like Photogrammetry Model for VFR
            navigation.
          </p>
        </TextBlock>
      </Columns>
      <ButtonStack
        links={[
          { href: "/ifr-navigation", label: "IFR Navigation" },
          { href: "/procedures", label: "Procedures" },
          { href: "/book-a-session?type=professional", label: "Book a Session" },
        ]}
      />
    </>
  );
}
