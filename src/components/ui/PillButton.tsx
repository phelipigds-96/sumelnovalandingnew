import type { ReactNode } from "react";

type Variant = "lemon" | "red" | "outline-light" | "blue" | "outline-blue";
const styles: Record<Variant, string> = {
  lemon: "bg-lemon text-blue-deep shadow-[0_6px_0_0_var(--sumel-blue-deep)] hover:shadow-[0_3px_0_0_var(--sumel-blue-deep)] hover:translate-y-[3px]",
  red: "bg-red text-white shadow-[0_6px_0_0_oklch(0.42_0.18_20)] hover:shadow-[0_3px_0_0_oklch(0.42_0.18_20)] hover:translate-y-[3px]",
  blue: "bg-blue text-white shadow-[0_6px_0_0_var(--sumel-blue-deep)] hover:shadow-[0_3px_0_0_var(--sumel-blue-deep)] hover:translate-y-[3px]",
  "outline-light": "border-2 border-white/80 text-white hover:bg-white hover:text-blue",
  "outline-blue": "border-2 border-blue text-blue hover:bg-blue hover:text-white",
};

export function PillButton({ href, children, variant = "lemon", external, className = "" }: { href: string; children: ReactNode; variant?: Variant; external?: boolean; className?: string }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 font-display text-lg font-semibold transition-all duration-200 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-lemon ${styles[variant]} ${className}`}
    >
      {children}
      <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-[-8deg]">→</span>
    </a>
  );
}
