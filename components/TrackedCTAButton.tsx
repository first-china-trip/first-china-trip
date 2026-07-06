"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

type TrackedCTAButtonProps = {
  children: React.ReactNode;
  href: string;
  eventName: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  properties?: Record<string, string>;
};

export function TrackedCTAButton({
  children,
  href,
  eventName,
  variant = "primary",
  className = "",
  properties = {},
}: TrackedCTAButtonProps) {
  const styles = {
    primary: "bg-orange text-white shadow-soft hover:bg-[#d9632f]",
    secondary: "bg-forest text-white hover:bg-ink",
    ghost: "border border-ink/15 bg-white text-ink hover:border-orange hover:text-orange",
  };

  return (
    <Link
      href={href}
      onClick={() => trackEvent(eventName, properties)}
      className={`focus-ring inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-bold transition ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
