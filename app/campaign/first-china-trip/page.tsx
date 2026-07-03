import type { Metadata } from "next";
import Link from "next/link";
import { CTAButton, WhatsAppButton } from "@/components/CTAButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { InquiryForm } from "@/components/InquiryForm";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { TripCard } from "@/components/TripCard";
import { campaignFaqs } from "@/lib/faqs";
import { featuredTrips } from "@/lib/trips";

export const metadata: Metadata = {
  title: "First China Trip | China Private Trips for First-Time Visitors",
  description:
    "Private China trips for first-time visitors entering through Hong Kong, Shenzhen or Guangzhou. We help with routes, payment, trains, hotels and local support.",
  openGraph: {
    title: "First China Trip | China Private Trips for First-Time Visitors",
    description:
      "Private China trips for first-time visitors entering through Hong Kong, Shenzhen or Guangzhou. We help with routes, payment, trains, hotels and local support.",
    url: "/campaign/first-china-trip",
  },
};

const painPoints = [
  ["Visa and entry route confusion", "Understand possible routes before you book flights."],
  ["WeChat Pay / Alipay setup", "Prepare mobile payment so daily travel feels smoother."],
  ["Language barrier", "Reduce stress around hotels, drivers, restaurants and timing."],
  ["High-speed train booking", "Choose the right station, route and realistic schedule."],
  ["Hotel location", "Stay in areas that fit your arrival, food and transport needs."],
  ["Local transportation", "Know when to use metro, taxi, private car or train."],
  ["Family-friendly pacing", "Avoid rushing too many cities with kids or luggage."],
  ["Transparent pricing", "Start with a clear price range before detailed planning."],
];

const solutions = [
  "Private itinerary planning",
  "English-speaking guide or local assistant arrangement",
  "Airport / train station transfer arrangement",
  "WeChat / Alipay setup guidance",
  "Bullet train booking assistance",
  "Hotel area and hotel selection support",
  "Local food guidance",
  "Flexible daily schedule",
  "24/7 trip support",
];

const gatewayReasons = [
  "Easy connection with Hong Kong",
  "Good for short Mainland China extensions",
  "Great first look at modern China",
  "Convenient high-speed train connections to Guangzhou and Guilin",
  "Less overwhelming than rushing Beijing, Shanghai and Xi'an in one trip",
  "Ideal for first-time visitors who want local support",
];

export default function CampaignPage() {
  return (
    <>
      <Header />
      <main>
        <section className="overflow-hidden bg-cream">
          <div className="section-shell grid gap-10 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-24 lg:pt-16">
            <div>
              <p className="eyebrow">Private China trips from Hong Kong / Shenzhen / Guangzhou</p>
              <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
                Your First China Trip, Handled.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">
                Private China trips for first-time visitors entering through Hong Kong, Shenzhen or
                Guangzhou. We help with routes, payment, trains, hotels, local guides and flexible
                support.
              </p>
              <p className="mt-5 text-base font-black text-forest">
                No language stress. No payment confusion. No rigid group tour.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CTAButton className="sm:w-auto">Plan My China Trip</CTAButton>
                <WhatsAppButton className="sm:w-auto" />
                <CTAButton href="#sample-trips" variant="ghost" className="sm:w-auto">
                  View Sample Trips
                </CTAButton>
              </div>
              <p className="mt-5 max-w-xl text-xs leading-6 text-ink/55">
                Travel rules and visa policies may change. We help you understand possible routes
                and prepare your trip information, but travelers should confirm official entry
                requirements before departure.
              </p>
            </div>

            <div className="relative">
              <div className="rounded-[2rem] border border-ink/10 bg-white p-5 shadow-soft">
                <div className="rounded-[1.5rem] bg-forest p-5 text-white">
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                      Trip planning card
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">
                      24h route idea
                    </span>
                  </div>
                  <div className="mt-8 grid gap-4">
                    <HeroCardRow label="Arrival city" value="Hong Kong / Shenzhen / Guangzhou" />
                    <HeroCardRow label="Trip style" value="Private / Family / Short stopover" />
                    <HeroCardRow label="Support" value="Payment, trains, hotels, local guide" />
                    <HeroCardRow label="Response" value="Suggested route within 24 hours" />
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {["Payment", "Trains", "Hotels"].map((item) => (
                    <div key={item} className="rounded-2xl bg-cream p-4 text-center">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/45">
                        Help with
                      </p>
                      <p className="mt-2 text-sm font-black text-ink">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell">
            <div className="max-w-3xl">
              <p className="eyebrow">First-time China travel problems</p>
              <h2 className="mt-4 text-4xl font-black leading-tight text-ink lg:text-5xl">
                First time in China? The hard part is not choosing attractions.
              </h2>
              <p className="mt-5 text-lg leading-8 text-ink/70">
                Many travelers already know China is beautiful. What they worry about is how to
                actually travel smoothly.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {painPoints.map(([title, copy]) => (
                <article key={title} className="rounded-[1.5rem] border border-ink/10 bg-cream p-5">
                  <h3 className="text-lg font-black text-ink">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink/65">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-forest py-16 text-white lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="eyebrow">China made easier</p>
              <h2 className="mt-4 text-4xl font-black leading-tight lg:text-5xl">
                We make China easier before and during your trip.
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/70">
                The hard part of traveling China is not choosing attractions. The hard part is
                payment, language, transport, hotels, entry routes and local support.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {solutions.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/8 p-4">
                  <span className="text-lg font-black text-orange">+</span>
                  <p className="mt-2 text-sm font-bold leading-6">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="sample-trips" className="bg-cream py-16 lg:py-24">
          <div className="section-shell">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className="eyebrow">Featured private trips</p>
                <h2 className="mt-4 text-4xl font-black leading-tight text-ink lg:text-5xl">
                  Start with a simple route, then customize the pace.
                </h2>
              </div>
              <Link href="/trips" className="text-sm font-black text-orange hover:text-forest">
                View all trips
              </Link>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {featuredTrips.map((trip) => (
                <TripCard key={trip.slug} trip={trip} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow">Gateway route advantage</p>
              <h2 className="mt-4 text-4xl font-black leading-tight text-ink lg:text-5xl">
                Why start your China trip from Hong Kong, Shenzhen or Guangzhou?
              </h2>
            </div>
            <div className="grid gap-3">
              {gatewayReasons.map((reason) => (
                <div key={reason} className="rounded-2xl border border-ink/10 bg-cream p-4">
                  <p className="font-bold text-ink">{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cream py-16 lg:py-24">
          <div className="section-shell">
            <div className="max-w-3xl">
              <p className="eyebrow">Price guide</p>
              <h2 className="mt-4 text-4xl font-black leading-tight text-ink lg:text-5xl">
                Simple price guidance before you ask.
              </h2>
              <p className="mt-5 text-lg leading-8 text-ink/70">
                Private trip prices depend on group size, hotel level, guide arrangement, transfers,
                travel dates and travel style.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {featuredTrips.map((trip) => (
                <div key={trip.slug} className="rounded-[1.5rem] border border-ink/10 bg-white p-5">
                  <p className="text-sm font-black text-ink">{trip.title}</p>
                  <p className="mt-3 text-2xl font-black text-orange">{trip.price}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-ink/60">
              Final price depends on your group size, hotel level, travel dates, guide arrangement
              and transportation needs.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="rounded-[2rem] border border-ink/10 bg-cream p-5">
              <div className="grid min-h-80 place-items-center rounded-[1.5rem] border border-dashed border-ink/20 bg-white text-center">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.16em] text-ink/40">
                    Photo placeholder
                  </p>
                  <p className="mt-3 text-lg font-black text-ink">Shenzhen-based local planner</p>
                  <p className="mt-2 text-sm text-ink/60">
                    Replace with your personal or work photo
                  </p>
                </div>
              </div>
            </div>
            <div>
              <p className="eyebrow">Local and practical</p>
              <h2 className="mt-4 text-4xl font-black leading-tight text-ink lg:text-5xl">
                Planned by a Shenzhen-based local travel planner.
              </h2>
              <p className="mt-5 text-lg leading-8 text-ink/70">
                I am a Shenzhen-based travel planner with experience in local operations, itinerary
                design and private trip planning. I help first-time visitors understand how China
                travel really works, from payment and transportation to hotels, food and local
                experiences.
              </p>
              <p className="mt-4 text-lg leading-8 text-ink/70">
                This is not a rigid big-bus group tour. I focus on practical, flexible and
                comfortable private trips for travelers who want China to feel easier.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {["Local planner", "Shenzhen-based", "Private trips", "First-time visitors"].map(
                  (badge) => (
                    <span key={badge} className="rounded-full bg-cream px-4 py-2 text-sm font-bold">
                      {badge}
                    </span>
                  ),
                )}
              </div>
              <p className="mt-5 text-sm text-ink/55">Real traveler reviews will be added soon.</p>
            </div>
          </div>
        </section>

        <section className="bg-cream py-16 lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">FAQ</p>
              <h2 className="mt-4 text-4xl font-black leading-tight text-ink lg:text-5xl">
                China Travel Questions We Help With
              </h2>
            </div>
            <FaqAccordion items={campaignFaqs} />
          </div>
        </section>

        <section id="inquiry" className="bg-white py-16 lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
            <div>
              <p className="eyebrow">Start planning</p>
              <h2 className="mt-4 text-4xl font-black leading-tight text-ink lg:text-5xl">
                Tell us your passport country, arrival city and travel dates.
              </h2>
              <p className="mt-5 text-lg leading-8 text-ink/70">
                We will suggest the easiest China route for your first trip.
              </p>
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}

function HeroCardRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/10 p-4">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">{label}</p>
      <p className="mt-2 text-base font-black">{value}</p>
    </div>
  );
}
