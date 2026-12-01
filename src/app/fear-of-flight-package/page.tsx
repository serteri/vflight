import type { Metadata } from "next";
import { ButtonStack, Columns, PageTitle, TextBlock } from "@/components/Blocks";
import { images } from "@/data/vflight";

export const metadata: Metadata = {
  title: "Fear of Flight Package",
  description: "Experience flight in a safe, controlled environment to help ease a fear of flying.",
  alternates: { canonical: "/fear-of-flight-package" },
};

export default function FearOfFlightPage() {
  return (
    <>
      <PageTitle photo={images.homeSlides[0]} intro="Experience flight in a safe and controlled environment.">
        Fear of Flight Package
      </PageTitle>
      <Columns count={1}>
        <TextBlock photo={images.fear} title="Are you scared of flying?">
          <p>{'For someone who is scared of flying, the thought of getting on a real airplane can be overwhelming and anxiety-inducing. However, using a flight simulator can be a great way to help alleviate those fears and provide a sense of control and understanding.'}</p>
          <p>{'Firstly, a flight simulator can help someone with a fear of flying by allowing them to experience the sensation of flight in a safe and controlled environment. By providing a realistic simulation of what it feels like to take off, fly, and land, the simulator can help to familiarize the individual with the experience of flying, helping to reduce the fear of the unknown.'}</p>
          <p>{'Secondly, the simulator can be used to simulate scenarios that might cause fear or anxiety in a real flight, such as turbulence or unexpected noises. This can help the individual to understand that these situations are normal and can be managed, helping to reduce anxiety and build confidence.'}</p>
          <p>{'Finally, using a flight simulator can also provide education on how aircraft work, and what to expect during a real flight. Understanding the mechanics and processes involved in flying can help to dispel myths and misconceptions, and provide a greater sense of control and understanding.'}</p>
          <p>{'Overall, a flight simulator can be an excellent tool for someone who is scared of flying, providing a safe and controlled environment to experience and understand the world of aviation.'}</p>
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
