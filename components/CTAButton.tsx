import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

type CTAButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function CTAButton({
  children,
  href = "#inquiry",
  variant = "primary",
  className = "",
}: CTAButtonProps) {
  const styles = {
    primary: "bg-orange text-white shadow-soft hover:bg-[#d9632f]",
    secondary: "bg-forest text-white hover:bg-ink",
    ghost: "border border-ink/15 bg-white text-ink hover:border-orange hover:text-orange",
  };

  return (
    <Link
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-bold transition ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function WhatsAppButton({ className = "" }: { className?: string }) {
  return (
    <CTAButton href={siteConfig.whatsappUrl} variant="secondary" className={className}>
      Ask on WhatsApp
    </CTAButton>
  );
}
