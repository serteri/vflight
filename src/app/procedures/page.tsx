import type { Metadata } from "next";
import { ButtonStack, Columns, PageTitle, TextBlock } from "@/components/Blocks";
import { images } from "@/data/vflight";

export const metadata: Metadata = {
  title: "Procedures",
  description: "Practise emergency, standard and abnormal procedures on a panel matched to your aircraft.",
  alternates: { canonical: "/procedures" },
};

export default function ProceduresPage() {
  return (
    <>
      <PageTitle photo={images.procedures[0]} intro="Emergency, standard and abnormal procedures on a panel matched to your aircraft.">
        Procedures
      </PageTitle>
      <Columns count={3}>
        <TextBlock photo={images.procedures[0]}>
          <p>
            Our simulator offers a range of scenarios and challenges that can help pilots to develop their procedural
            skills, including <strong>emergency procedures</strong>, <strong>standard operating procedures</strong>, and{" "}
            <strong>abnormal operations</strong>.
          </p>
        </TextBlock>
        <TextBlock photo={images.procedures[1]}>
          <p>
            Our simulator also allows pilots to practice using a range of cockpit systems and equipment, including
            avionics, communication systems, and flight instruments. This can help pilots to become more familiar with
            these systems and equipment, and develop the skills they need to use them effectively in the air.
          </p>
        </TextBlock>
        <TextBlock photo={images.procedures[2]}>
          <p>
            We are able to simulate different type of aircrafts with their instruments positioned to match the real
            instrument panel. VFLIGHT is not <em>one type fits all</em> kind of simulator. This allows us to provide a
            very realistic practice on the type, and train muscle memory as well during a sim session. When pilots
            transition from our simulator to the real aircraft they will not feel a difference which mitigates possible
            confusions especially when it comes to executing checklists.
          </p>
        </TextBlock>
      </Columns>
      <ButtonStack
        links={[
          { href: "/ppl-cpl-vfr-nvfr-nav", label: "PPL & CPL VFR / NVFR Navigation" },
          { href: "/ifr-navigation", label: "IFR Navigation" },
          { href: "/book-a-session?type=professional", label: "Book a Session" },
        ]}
      />
    </>
  );
}
