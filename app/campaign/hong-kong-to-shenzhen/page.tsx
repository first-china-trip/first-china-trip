import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTAButton, WhatsAppButton } from "@/components/CTAButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SimpleInquiryForm } from "@/components/SimpleInquiryForm";
import { TripCard } from "@/components/TripCard";
import type { FaqItem } from "@/lib/faqs";
import { imageAssets } from "@/lib/imageAssets";
import { trips } from "@/lib/trips";

export const metadata: Metadata = {
  title: "Hong Kong to Shenzhen Private Tours",
  description:
    "Private Shenzhen local life tours and short China trips for first-time visitors entering from Hong Kong. Get help with payment, transport, food, hotels and local support.",
  openGraph: {
    title: "Hong Kong to Shenzhen Private Tours | First China Trip",
    description:
      "Private Shenzhen local life tours and short China trips for first-time visitors entering from Hong Kong.",
    url: "/campaign/hong-kong-to-shenzhen",
  },
};

const problemPoints = [
  "Which border or train route should I use?",
  "Can I use Alipay or WeChat Pay?",
  "What if I cannot speak Chinese?",
  "Is Shenzhen worth visiting?",
  "Should I stay one day or four days?",
  "Can someone help with food, transport and local experience?",
];

const solutionItems = [
  "Shenzhen local life planning",
  "Hong Kong to Shenzhen route advice",
  "WeChat / Alipay setup guidance",
  "Local food and citywalk",
  "Metro / taxi / private car support",
  "English-speaking guide or local assistant arrangement",
  "Hotel area suggestions",
  "Optional Guangzhou / Guilin extension",
];

const whyShenzhen = [
  "Very close to Hong Kong",
  "Modern, safe and easy to experience",
  "Great for local food, metro, malls, technology and everyday Chinese life",
  "Easier than starting with a rushed multi-city tour",
  "Good base to continue to Guangzhou or Guilin",
];

const headingStyles = {
  hero: "mt-5 max-w-4xl text-5xl font-black leading-[1.04] text-ink md:text-6xl lg:text-7xl",
  section: "mt-4 text-4xl font-black leading-[1.06] text-ink md:text-5xl",
  sectionInverse: "mt-4 text-4xl font-black leading-[1.06] text-white md:text-5xl",
};

const galleryItems = [
  {
    title: "Shenzhen waterfront and citywalk",
    copy: "A modern first look at Mainland China, minutes from Hong Kong.",
    image: imageAssets.shenzhenLocalLifeWaterfront,
  },
  {
    title: "Local food and dim sum",
    copy: "Dim sum, tea and Cantonese flavors are part of the local experience.",
    image: imageAssets.localFoodCantoneseDimSum,
  },
  {
    title: "Metro, rail and citywalk",
    copy: "Understand Shenzhen through transport, neighborhoods and everyday city life.",
    image: imageAssets.metroCitywalkShenzhen,
  },
];

const trustBadges = [
  "Shenzhen-based",
  "First-time visitor specialist",
  "Flexible private trips",
  "Local travel operations",
];

const hkFeaturedTrips = trips
  .filter((trip) =>
    [
      "shenzhen-local-life-tour",
      "hong-kong-shenzhen-4-days",
      "shenzhen-guangzhou-guilin-6-days",
    ].includes(trip.slug),
  )
  .map((trip) => {
    const overrides: Record<string, Partial<typeof trip>> = {
      "shenzhen-local-life-tour": {
        price: "From USD 99-199 per person",
        bestFor: ["Hong Kong visitors with one free day"],
      },
      "hong-kong-shenzhen-4-days": {
        price: "From USD 699-1,299 per person based on 2 travelers",
        bestFor: ["First Mainland China experience"],
      },
      "shenzhen-guangzhou-guilin-6-days": {
        price: "From USD 1,199-2,299 per person based on 2 travelers",
        bestFor: ["Modern China + classic scenery"],
      },
    };

    return { ...trip, ...overrides[trip.slug] };
  });

const hkFaqs: FaqItem[] = [
  {
    question: "Can I visit Shenzhen from Hong Kong?",
    answer:
      "Many travelers visit Shenzhen from Hong Kong, but the best route depends on your passport country, current entry rules, hotel location, luggage and travel dates. We help you think through a practical border or train route.",
  },
  {
    question: "Is Shenzhen worth visiting for one day?",
    answer:
      "Yes, especially if you want a first look at modern Mainland China, local food, metro life, shopping malls, tech areas and everyday city life without committing to a long multi-city tour.",
  },
  {
    question: "Do I need a visa to enter Mainland China from Hong Kong?",
    answer:
      "Entry requirements depend on your passport country, route, stay length and current policy. Travelers should confirm official requirements before departure.",
  },
  {
    question: "Can foreigners use Alipay or WeChat Pay in Shenzhen?",
    answer:
      "Many foreign travelers can link international cards to Alipay or WeChat Pay, but setup and acceptance may vary. We help you prepare before arrival and guide you after arrival.",
  },
  {
    question: "Can I do Shenzhen as a day trip?",
    answer:
      "Yes, a Shenzhen day trip can work if the border route, timing and activities are planned realistically. It is best for local life, food, citywalk, malls and modern China experiences.",
  },
  {
    question: "Can I extend from Shenzhen to Guangzhou or Guilin?",
    answer:
      "Yes. Shenzhen connects well to Guangzhou by high-speed train, and Guilin / Yangshuo can be added for classic scenery if you have more days and want a broader first China route.",
  },
  {
    question: "Is this a private tour or fixed group tour?",
    answer:
      "It is private or customized support, not a fixed big-bus group tour. The route can be adjusted based on your pace, interests, arrival city and travel dates.",
  },
];

export default function HongKongToShenzhenCampaignPage() {
  return (
    <>
      <Header ctaLabel="Get Free Route Idea" mobileCtaLabel="Route" />
      <main>
        <section className="overflow-hidden bg-cream">
          <div className="section-shell grid gap-10 pb-16 pt-10 lg:grid-cols-[1.03fr_0.97fr] lg:items-center lg:pb-24 lg:pt-16">
            <div>
              <p className="eyebrow">Hong Kong to Shenzhen private trip planning</p>
              <h1 className={headingStyles.hero}>
                Add an Easy Mainland China Trip to Your Hong Kong Visit.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">
                Private Shenzhen local life tours and short China trips for first-time visitors
                entering from Hong Kong.
              </p>
              <p className="mt-5 text-base font-black text-forest">
                No language stress. No payment confusion. No rigid group tour.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CTAButton className="sm:w-auto">Get My Shenzhen Route Idea</CTAButton>
                <WhatsAppButton className="sm:w-auto" />
                <CTAButton href="#sample-trips" variant="ghost" className="sm:w-auto">
                  See Sample Trips
                </CTAButton>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="relative min-h-[21rem] overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-soft">
                <Image
                  src={imageAssets.heroShenzhenBlueHour.src}
                  alt={imageAssets.heroShenzhenBlueHour.alt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(min-width: 1024px) 48vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/68 via-ink/10 to-white/10" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 p-4 backdrop-blur">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-orange">
                    {imageAssets.heroShenzhenBlueHour.title}
                  </p>
                  <p className="mt-2 text-sm font-bold leading-6 text-ink/75">
                    {imageAssets.heroShenzhenBlueHour.description}
                  </p>
                </div>
              </div>

              <div className="rounded-[2rem] border border-ink/10 bg-forest p-5 text-white shadow-soft">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                    Route idea
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">
                    HK gateway
                  </span>
                </div>
                <div className="mt-8 grid gap-4">
                  <HeroCardRow
                    label="Route idea"
                    value="Hong Kong -> Shenzhen -> Guangzhou / Guilin"
                  />
                  <HeroCardRow
                    label="Support"
                    value="Border route, payment, local transport, food, hotel, guide"
                  />
                  <HeroCardRow label="Response" value="Suggested route within 24 hours" />
                </div>
              </div>
              <div className="rounded-[1.25rem] border border-ink/10 bg-white p-5 shadow-soft">
                <p className="text-sm font-bold leading-6 text-ink/70">
                  Best for travelers already in Hong Kong who want one easy Mainland China step
                  without a rushed, confusing group tour.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell">
            <div className="max-w-3xl">
              <p className="eyebrow">The first Mainland step</p>
              <h2 className={headingStyles.section}>
                Hong Kong is easy. Mainland China can feel confusing for first-time visitors.
              </h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {problemPoints.map((point) => (
                <article key={point} className="rounded-[1.5rem] border border-ink/10 bg-cream p-5">
                  <p className="text-lg font-black leading-7 text-ink">{point}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-forest py-16 text-white lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="eyebrow">Private local support</p>
              <h2 className={headingStyles.sectionInverse}>
                We make your first Mainland China step easier.
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/70">
                You do not need to figure out border routes, payment, transport, food and hotel
                areas alone. Start with Shenzhen, then extend if the route makes sense.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {solutionItems.map((item) => (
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
                <p className="eyebrow">Sample trips from Hong Kong</p>
                <h2 className={headingStyles.section}>
                  Choose one easy Shenzhen route, or extend deeper into China.
                </h2>
              </div>
              <Link href="/trips" className="text-sm font-black text-orange hover:text-forest">
                View all trips
              </Link>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {hkFeaturedTrips.map((trip) => (
                <TripCard key={trip.slug} trip={trip} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell">
            <div className="max-w-3xl">
              <p className="eyebrow">Modern China and local life</p>
              <h2 className={headingStyles.section}>
                A first look at modern China and local life.
              </h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {galleryItems.map((item) => (
                <article
                  key={item.title}
                  className="overflow-hidden rounded-[1.75rem] border border-ink/10 bg-cream shadow-soft"
                >
                  <div className="relative min-h-56">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      className="object-cover"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-black leading-[1.12] text-ink">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-ink/65">{item.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow">Why Shenzhen</p>
              <h2 className={headingStyles.section}>
                Why Shenzhen is a good first Mainland China stop from Hong Kong
              </h2>
            </div>
            <div className="grid gap-3">
              {whyShenzhen.map((reason) => (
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
              <h2 className={headingStyles.section}>
                Simple price guidance for Hong Kong to Shenzhen trips.
              </h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {hkFeaturedTrips.map((trip) => (
                <div key={trip.slug} className="rounded-[1.5rem] border border-ink/10 bg-white p-5">
                  <p className="text-sm font-black text-ink">{trip.title}</p>
                  <p className="mt-3 text-2xl font-black text-orange">{trip.price}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-ink/60">
              Final price depends on group size, hotel level, guide arrangement, transfers, travel
              dates and itinerary details.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-cream shadow-soft">
              <div className="relative min-h-[24rem]">
                {/* TODO: replace with planner-portrait-shenzhen.jpg when ready */}
                <Image
                  src={imageAssets.shenzhenLocalLifeWaterfront.src}
                  alt="Shenzhen waterfront citywalk with local planning support"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 38vw, 100vw"
                />
                <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/90 p-4 backdrop-blur">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-orange">
                    Shenzhen-based local trip planner
                  </p>
                  <p className="mt-2 text-sm font-bold text-ink">
                    Local planning support from Shenzhen
                  </p>
                </div>
              </div>
            </div>
            <div>
              <p className="eyebrow">Local trust</p>
              <h2 className={headingStyles.section}>Planned by a Shenzhen-based travel planner.</h2>
              <p className="mt-5 text-lg leading-8 text-ink/70">
                I am a Shenzhen-based travel planner. I help first-time visitors make China easier
                from Hong Kong, especially with payment, trains, hotel areas, local food and
                flexible daily planning.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {trustBadges.map((badge) => (
                  <span key={badge} className="rounded-full bg-cream px-4 py-2 text-sm font-bold">
                    {badge}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm text-ink/50">Real traveler reviews will be added soon.</p>
            </div>
          </div>
        </section>

        <section className="bg-cream py-16 lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">FAQ</p>
              <h2 className={headingStyles.section}>
                Questions about visiting Shenzhen from Hong Kong
              </h2>
            </div>
            <FaqAccordion items={hkFaqs} />
          </div>
        </section>

        <section id="inquiry" className="scroll-mt-24 bg-white pb-28 pt-16 md:pb-16 lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
            <div>
              <p className="eyebrow">Free route idea</p>
              <h2 className={headingStyles.section}>Get a free Shenzhen route idea.</h2>
              <p className="mt-5 text-lg leading-8 text-ink/70">
                Send your dates, passport country and trip length. We will suggest whether a
                Shenzhen day trip, 4-day stay or Guangzhou / Guilin extension makes sense.
              </p>
            </div>
            <SimpleInquiryForm submitLabel="Send My Route Details" />
          </div>
        </section>
      </main>
      <Footer />
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-cream/95 p-3 backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-2 gap-2">
          <CTAButton className="min-h-12 px-4">Get Route Idea</CTAButton>
          <WhatsAppButton className="min-h-12 px-4" />
        </div>
      </div>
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
