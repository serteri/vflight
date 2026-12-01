import type { Metadata } from "next";
import { ButtonStack, Columns, PageTitle, TextBlock } from "@/components/Blocks";
import PriceBoard from "@/components/PriceBoard";
import { images } from "@/data/vflight";

export const metadata: Metadata = {
  title: "Professional Package",
  description: "Mobile flight simulator practice for flight tests, proficiency checks, skills and procedures in Brisbane.",
  alternates: { canonical: "/professional-package" },
};

export default function ProfessionalPackagePage() {
  return (
    <>
      <PageTitle photo={images.proTop} intro="Flight test, proficiency check or skills and procedures, practised at your own place.">
        For Pilots
      </PageTitle>
      <Columns>
        <TextBlock photo={images.proTop}>
          <p>
            Our mission is to bring one of the most versatile training tools in the most convenient and cost effective
            way to your door! Whether it&apos;s for a Flight Test, Proficiency Check or simply to brush up Skills and
            Procedures, we can help you get prepared and proficient at the comfort of your own place.
          </p>
        </TextBlock>
        <TextBlock photo={images.proRecorded} title="Recorded sessions">
          <p>
            Our practice sessions are being recorded by 4 cameras covering all angles and those recordings can be used
            as a debrief material for our pilots and their instructors. It also provides feedback to instructors and
            institutes about whether their company SOPs are being followed during our practice/training sessions.
          </p>
        </TextBlock>
      </Columns>
      <Columns count={1}>
        <TextBlock title="Why VFLIGHT SIMULATION?">
          <p>
            During flight training, pilots are facing various challenges when it comes to learning new concepts and
            getting new ratings. Also when pilots take a new job, the stress of sitting in an aircraft they have never
            flown before and trying to follow correct flight procedures whilst staying ahead of a complex aircraft can
            be overwhelming. It is very normal to underperform in certain flights and have a remedial lesson which
            doubles the cost of that one particular flight (and it would be more expensive and there would be more at
            stake if it is a flight test or a line check!). Being well prepared would put any pilot ahead of their
            competitors. At VFLIGHT, we can create instrument panels that closely matches our pilot&apos;s real life
            aircraft, and set up their actual flight lesson/test/check to get them proficient of all aircraft and flight
            procedures. These practices eliminate concerns for underperforming and greatly reduce stress which almost
            always lead to successful flights.
          </p>
        </TextBlock>
      </Columns>
      <PriceBoard ids={["professional"]} />
      <h2 className="heading container-page pt-10">Choose practice type below</h2>
      <ButtonStack
        links={[
          { href: "/ppl-cpl-vfr-nvfr-nav", label: "PPL & CPL VFR / NVFR Navigation" },
          { href: "/ifr-navigation", label: "IFR Navigation" },
          { href: "/procedures", label: "Procedures" },
        ]}
      />
      <p className="container-page mb-12 border-l-4 border-caution py-1 text-sm">
        Disclaimer: Although VFLIGHT SIMULATION Mobile Flight Simulator is meeting CASA certification requirements, it
        is not certified therefore pilots cannot log flight hours or recency on their logbooks.
      </p>
    </>
  );
}
