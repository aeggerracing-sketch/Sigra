import Link from "next/link";
import type { ComponentProps } from "react";

// Square-cornered, uppercase, condensed. The brief rules out pill-shaped buttons.
export type ButtonVariant = "primary" | "secondary" | "dark" | "text";

const base =
  "inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[2px] font-display text-lg font-semibold uppercase leading-none tracking-wider transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-signal px-6 text-pit hover:bg-signal-deep",
  secondary: "border-2 border-chalk px-6 text-chalk hover:bg-chalk hover:text-pit",
  dark: "border-2 border-ink px-6 text-ink hover:bg-ink hover:text-chalk",
  text: "min-h-0 px-0 text-signal underline decoration-2 underline-offset-[6px] hover:text-chalk",
};

export function buttonClasses(variant: ButtonVariant = "primary", extra = ""): string {
  return [base, variants[variant], extra].filter(Boolean).join(" ");
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 12" className="h-3 w-5 shrink-0 fill-current">
      <path d="M0 4.5h14V0l6 6-6 6V7.5H0z" />
    </svg>
  );
}

type LinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant; arrow?: boolean };

export function ButtonLink({ variant = "primary", arrow = false, className = "", children, ...props }: LinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...props}>
      {children}
      {arrow ? <Arrow /> : null}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function Button({ variant = "primary", className = "", type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}
