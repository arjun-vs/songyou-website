import Link from "next/link";
import type { ReactNode } from "react";

type Props = { href: string; children: ReactNode; variant?: "primary" | "ghost"; className?: string; download?: boolean; prefetch?: boolean };

const styles = {
  primary: "bg-lime text-ink hover:bg-[#e4fb7a] shadow-[0_10px_40px_-12px_rgba(215,244,91,0.6)]",
  ghost: "border border-line text-text hover:border-lime/50 hover:text-lime",
};

/** A pill link. Plain <a> for API routes and files, Next's Link for pages. */
export function Button({ href, children, variant = "primary", className = "", prefetch }: Props) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-bold transition duration-200 active:scale-[0.97] ${styles[variant]} ${className}`;
  if (href.startsWith("/api/") || href.startsWith("http")) {
    return <a href={href} className={classes} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>{children}</a>;
  }
  return <Link href={href} className={classes} prefetch={prefetch}>{children}</Link>;
}
