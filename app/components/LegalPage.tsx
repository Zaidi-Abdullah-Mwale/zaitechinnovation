import type { ReactNode } from "react";
import { PageHeader } from "./ui";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader eyebrow={`Last updated ${updated}`} title={title} />
      <div className="container-x pt-14 pb-24 md:pt-20 md:pb-32">
        <div className="max-w-[68ch] space-y-5 text-lg leading-relaxed text-grey-strong md:ml-[33%] [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
          {children}
        </div>
      </div>
    </>
  );
}
