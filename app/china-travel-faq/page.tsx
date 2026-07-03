import type { Metadata } from "next";
import { CTAButton } from "@/components/CTAButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { faqCategories } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "China Travel FAQ for First-Time Visitors",
  description:
    "Practical China travel FAQ covering visa and entry, payment, language, transportation, hotels, family travel and private tours.",
  openGraph: {
    title: "China Travel FAQ for First-Time Visitors | First China Trip",
    description:
      "Practical China travel FAQ covering visa and entry, payment, language, transportation, hotels, family travel and private tours.",
  },
};

export default function ChinaTravelFaqPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-cream py-16 lg:py-24">
          <div className="section-shell">
            <p className="eyebrow">China Travel FAQ</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-black leading-tight text-ink lg:text-7xl">
              China Travel FAQ for First-Time Visitors
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink/70">
              Clear, practical answers for travelers who want to understand China before booking
              flights, hotels and private tours.
            </p>
            <div className="mt-8">
              <CTAButton>Ask About My Route</CTAButton>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell grid gap-8">
            {faqCategories.map((category) => (
              <section key={category.title} className="grid gap-5 lg:grid-cols-[0.38fr_0.62fr]">
                <div>
                  <h2 className="text-3xl font-black text-ink">{category.title}</h2>
                </div>
                <FaqAccordion items={category.items} />
              </section>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
