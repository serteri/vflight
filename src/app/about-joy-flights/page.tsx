import type { Metadata } from "next";
import { ButtonStack, Columns, PageTitle, TextBlock, VimeoVideo } from "@/components/Blocks";
import PriceBoard from "@/components/PriceBoard";
import { images, videos } from "@/data/vflight";

export const metadata: Metadata = {
  title: "About Joy Flights",
  description: "Fly with a licensed pilot: scenic flights, a realism package and fear of flight sessions.",
  alternates: { canonical: "/about-joy-flights" },
};

export default function AboutJoyFlightsPage() {
  return (
    <>
      <PageTitle photo={images.joy} intro="Take the controls with a certified flight instructor beside you.">
        About Joy Flights
      </PageTitle>
      <VimeoVideo video={videos.joy} />
      <Columns>
        <TextBlock photo={images.joy} title="Fly with a licensed pilot">
          <p>
            Flying a flight simulator with a certified flight instructor is fun, challenging and rewarding experience.
            The feeling of sitting in the cockpit with realistic controls and visuals whilst choosing from a wide range
            of airports and destinations can be incredibly immersive and exciting, allowing you to explore the world
            from a different perspective.
          </p>
        </TextBlock>
        <TextBlock title="Fly in different conditions">
          <p>
            With realistic weather and terrain models, as well as accurate physics and flight dynamics, flying a
            simulator is incredibly lifelike. This will provide a great sense of satisfaction and accomplishment,
            especially when completing challenging maneuvers or flights in different conditions.
          </p>
        </TextBlock>
      </Columns>
      <PriceBoard ids={["private"]} />
      <h2 className="heading container-page pt-10">Select a package below for more information</h2>
      <ButtonStack
        links={[
          { href: "/scenic-flight-experience", label: "Scenic Flight Experience" },
          { href: "/realism-package", label: "Realism Package" },
          { href: "/fear-of-flight-package", label: "Fear of Flight Package" },
        ]}
      />
    </>
  );
}
