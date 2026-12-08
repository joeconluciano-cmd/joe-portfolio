import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "glass";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
};

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold transition-[transform,box-shadow,background-color] duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-on-primary shadow-[0_10px_30px_-10px_var(--glow)] hover:shadow-[0_16px_40px_-10px_var(--glow)]",
  glass: "glass text-fg hover:bg-surface-strong",
};

/** A link styled as a button (all our CTAs navigate somewhere). */
export function ButtonLink({ variant = "primary", icon, children, className = "", ...rest }: Props) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {icon && (
        <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </a>
  );
}
