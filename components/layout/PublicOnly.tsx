"use client";
import { usePathname } from "next/navigation";

/** Shows its children everywhere except the private dashboard. */
export default function PublicOnly({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/admin") ? null : children;
}
