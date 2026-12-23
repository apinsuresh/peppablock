import React from "react";

interface PolicyPageLayoutProps {
  label: string;
  title: string;
  updatedAt: string;
  sections: { heading: string; body: string }[];
}

export function PolicyPageLayout({
  label,
  title,
  updatedAt,
  sections,
}: PolicyPageLayoutProps) {
  return (
    <div className="bg-brand-white">
      <div className="border-b border-brand-border bg-brand-light-grey">
        <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
            {label}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal md:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-xs text-brand-grey">
            Last updated: {updatedAt}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-8 px-4 py-10 pb-20 md:px-6">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-base font-bold text-brand-charcoal md:text-lg">
              {section.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-grey md:text-[15px]">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
