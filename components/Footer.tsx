import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-white">
      <div className="section-shell py-12">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-xl font-black">{siteConfig.brandName}</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">{siteConfig.slogan}</p>
            <p className="mt-5 max-w-xl text-xs leading-6 text-white/55">
              Travel rules and visa policies may change. Travelers should confirm official
              requirements before departure.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/50">Explore</p>
            <div className="mt-4 grid gap-3 text-sm">
              <Link href="/trips" className="hover:text-orange">
                Trips
              </Link>
              <Link href="/china-travel-faq" className="hover:text-orange">
                FAQ
              </Link>
              <Link href="/about" className="hover:text-orange">
                About
              </Link>
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/50">Contact</p>
            <div className="mt-4 grid gap-3 text-sm">
              <a href={siteConfig.whatsappUrl} className="hover:text-orange">
                WhatsApp: {siteConfig.whatsappDisplay}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-orange">
                Email: {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
