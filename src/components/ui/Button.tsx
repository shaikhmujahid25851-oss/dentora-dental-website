import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "light" | "ghost" | "mint";
export type ButtonSize = "md" | "lg" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60 active:translate-y-px";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-navy text-white shadow-soft hover:bg-navy-soft hover:shadow-lift",
  secondary: "bg-brand-dark text-white shadow-soft hover:bg-brand hover:shadow-lift",
  outline: "border border-navy/20 bg-white text-navy hover:border-navy hover:bg-sky",
  light: "bg-white text-navy shadow-soft hover:bg-mint",
  ghost: "text-navy hover:bg-navy/5",
  mint: "bg-mint text-navy hover:bg-[#c5e8e2]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-12 px-6 text-[0.95rem]",
  lg: "min-h-14 px-8 text-base",
};

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant, size, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClass(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}
