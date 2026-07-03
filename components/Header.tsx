import Link from "next/link";
import { CTAButton, WhatsAppButton } from "@/components/CTAButton";
import { siteConfig } from "@/lib/siteConfig";

type HeaderProps = {
  ctaLabel?: string;
  mobileCtaLabel?: string;
};

export function Header({ ctaLabel = "Plan My Trip", mobileCtaLabel = "Plan" }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur-xl">
      <div className="section-shell flex min-h-16 items-center justify-between gap-4">
        <Link href={siteConfig.campaignPath} className="flex flex-col leading-tight">
          <span className="text-base font-black text-ink">{siteConfig.brandName}</span>
          <span className="hidden text-xs font-medium text-ink/60 sm:block">
            Shenzhen-based private China trips
          </span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-ink/70 transition hover:text-orange"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <WhatsAppButton className="min-h-10 px-5" />
          <CTAButton className="min-h-10 px-5">{ctaLabel}</CTAButton>
        </div>
        <CTAButton className="min-h-10 px-5 md:hidden">{mobileCtaLabel}</CTAButton>
      </div>
    </header>
  );
}
