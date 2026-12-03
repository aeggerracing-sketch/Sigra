import type { ReactNode } from "react";

type Props = {
  id?: string;
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  tone?: "dark" | "light";
  className?: string;
};

/** Condensed uppercase heading with the orange arrow rule beneath it. */
export function SectionHeading({ id, children, as: Tag = "h2", tone = "dark", className = "" }: Props) {
  return (
    <div className={className}>
      <Tag
        id={id}
        className={`font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl ${
          tone === "light" ? "text-ink" : "text-chalk"
        }`}
      >
        {children}
      </Tag>
      <span aria-hidden="true" className="arrow-rule mt-4" />
    </div>
  );
}
