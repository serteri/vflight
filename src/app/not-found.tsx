import { ButtonStack, PageTitle } from "@/components/Blocks";

export default function NotFound() {
  return (
    <>
      <PageTitle>Page not found</PageTitle>
      <ButtonStack links={[{ href: "/", label: "Back to home" }]} />
    </>
  );
}
