import type { Metadata } from "next";
import { ButtonStack, Columns, PageTitle, Picture, TextBlock } from "@/components/Blocks";
import { images } from "@/data/vflight";

export const metadata: Metadata = {
  title: "Realism Package",
  description: "Follow real-life aviation rules and procedures with a briefing and debrief from our instructors.",
  alternates: { canonical: "/realism-package" },
};

export default function RealismPackagePage() {
  return (
    <>
      <PageTitle photo={images.realism[0]} intro="Real-life aviation rules, checklists and a debrief.">
        Realism Package
      </PageTitle>
      <Columns>
        {images.realism.map((photo) => (
          <Picture key={photo.src} photo={photo} />
        ))}
      </Columns>
      <Columns count={3}>
        <TextBlock title="Let's get serious!">
          <p>{'Realistic Flight Package is designed for those who want to follow real-life aviation rules and procedures. The package includes a detailed briefing session with our flight instructors, who will provide you with an overview of the aircraft and the procedures you will be following during your flight. They will also go over the real-life aviation rules and regulations you need to adhere to, ensuring that you get the most realistic experience possible.'}</p>
        </TextBlock>
        <TextBlock title="Feel like a real pilot">
          <p>{'Once the briefing session is complete, you will be able to take the controls of our high-tech flight simulator. During your flight, you will be required to follow real-life aviation procedures, such as conducting checklists and following Instrument Flight Rules (IFR) procedures.'}</p>
        </TextBlock>
        <TextBlock title="Debrief at the end of your flight">
          <p>{'Our flight instructors will be on hand to provide guidance and support throughout your flight, ensuring that you have a fun and rewarding experience. At the end of your flight, they will provide you with feedback and debrief you on your performance, giving you the opportunity to learn and improve your skills.'}</p>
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
