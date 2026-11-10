import { ButtonLink, PageHeader } from "./components/ui";

export default function NotFound() {
  return (
    <PageHeader
      eyebrow="404"
      title={
        <>
          This page doesn&apos;t exist<span className="text-brand">.</span>
        </>
      }
      lead={<p>It may have moved when we rebuilt the site. These links should get you back on track.</p>}
    >
      <div className="mt-10 flex flex-col gap-3 sm:flex-row md:ml-[33%]">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/work" variant="outline-light">See our work</ButtonLink>
      </div>
    </PageHeader>
  );
}
