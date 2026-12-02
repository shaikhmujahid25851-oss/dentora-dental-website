import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type SectionProps = {
  id?: string;
  tone?: "canvas" | "white" | "mint" | "navy" | "sky";
  className?: string;
  children: ReactNode;
  labelledBy?: string;
};

const tones = {
  canvas: "bg-canvas",
  white: "bg-white",
  mint: "bg-mint/50",
  sky: "bg-sky/60",
  navy: "bg-navy text-white",
};

export function Section({ id, tone = "canvas", className = "", children, labelledBy }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-20 sm:py-24 lg:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

type HeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  as: Tag = "h2",
  className = "",
}: HeadingProps) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && (
        <p
          className={`mb-4 text-xs font-bold uppercase tracking-[0.2em] ${light ? "text-mint" : "text-brand-dark"}`}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={`text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.75rem] ${light ? "!text-white" : ""}`}
      >
        {title}
      </Tag>
      {description && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? "text-sky/90" : "text-subtle"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

export function DemoBadge({ children = "Demo content", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-mint-deep/20 bg-mint px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-mint-deep ${className}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-mint-deep" />
      {children}
    </span>
  );
}
