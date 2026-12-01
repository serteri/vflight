import type { Metadata } from "next";
import { ButtonStack, Columns, PageTitle, Picture, TextBlock } from "@/components/Blocks";
import { images } from "@/data/vflight";

export const metadata: Metadata = {
  title: "Scenic Flight Experience",
  description: "Fly over famous landmarks and explore exotic locations in our mobile flight simulator.",
  alternates: { canonical: "/scenic-flight-experience" },
};

export default function ScenicFlightPage() {
  return (
    <>
      <PageTitle photo={images.scenic[0]} intro="Famous landmarks and exotic locations from the pilot seat.">
        Scenic Flights
      </PageTitle>
      <Columns>
        {images.scenic.map((photo) => (
          <Picture key={photo.src} photo={photo} />
        ))}
      </Columns>
      <Columns count={3}>
        <TextBlock>
          <p>{"Our scenic package offers an incredible opportunity to individuals who wants to fly over famous landmarks, explore exotic locations, and experience the world from a bird's-eye view. The package includes a detailed briefing session with our experienced flight instructors, who will provide you with an overview of the controls you will be using during your flight."}</p>
        </TextBlock>
        <TextBlock title="You have the control">
          <p>{'Once the briefing session is complete, you will be able to take the controls of our high-tech flight simulator, which offers incredibly realistic graphics and visual effects. You can choose from a variety of locations and landmarks, such as New York City, Paris, Tokyo, or even the Great Barrier Reef, and experience them from a unique and breathtaking perspective.'}</p>
        </TextBlock>
        <TextBlock title="We fly as a team">
          <p>{"Our instructors will be on hand to provide guidance and support throughout your flight, ensuring that you have a fun and rewarding experience. Our scenic flight package is a great way for people to enjoy the beauty of the world from a bird's-eye view, and offers an immersive and unforgettable experience that you won't soon forget."}</p>
        </TextBlock>
      </Columns>
      <ButtonStack
        links={[
          { href: "/book-a-session?type=private", label: "Click here to book your flight" },
        ]}
      />
    </>
  );
}
