import type { Metadata } from "next";
import { CTAButton } from "@/components/CTAButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { TripCard } from "@/components/TripCard";
import { trips } from "@/lib/trips";

export const metadata: Metadata = {
  title: "China Private Trips",
  description:
    "Private China trip ideas for first-time visitors entering through Hong Kong, Shenzhen or Guangzhou.",
  openGraph: {
    title: "China Private Trips | First China Trip",
    description:
      "Private China trip ideas for first-time visitors entering through Hong Kong, Shenzhen or Guangzhou.",
  },
};

export default function TripsPage() {
  const featured = trips.filter((trip) => trip.featured);
  const future = trips.filter((trip) => !trip.featured);

  return (
    <>
      <Header />
      <main>
        <section className="bg-cream py-16 lg:py-24">
          <div className="section-shell">
            <p className="eyebrow">Trip ideas</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-black leading-tight text-ink lg:text-7xl">
              Private China trips that start with practical support.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink/70">
              Start with a sample route, then adjust the pace, hotel level, guide arrangement,
              transfers and local experiences around your arrival city.
            </p>
            <div className="mt-8">
              <CTAButton>Ask for Quote</CTAButton>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell">
            <div className="max-w-3xl">
              <p className="eyebrow">Recommended first</p>
              <h2 className="mt-4 text-4xl font-black leading-tight text-ink">
                Best routes for early testing and paid traffic.
              </h2>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {featured.map((trip) => (
                <TripCard key={trip.slug} trip={trip} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cream py-16 lg:py-24">
          <div className="section-shell">
            <div className="max-w-3xl">
              <p className="eyebrow">Expandable products</p>
              <h2 className="mt-4 text-4xl font-black leading-tight text-ink">
                More private trip ideas to build out later.
              </h2>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {future.map((trip) => (
                <TripCard key={trip.slug} trip={trip} compact />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
