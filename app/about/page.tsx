import type { Metadata } from "next";
import { CTAButton, WhatsAppButton } from "@/components/CTAButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "A Shenzhen-based trip planner helping first-time visitors travel China more easily.",
  openGraph: {
    title: "About | First China Trip",
    description:
      "A Shenzhen-based trip planner helping first-time visitors travel China more easily.",
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-cream py-16 lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="eyebrow">About First China Trip</p>
              <h1 className="mt-4 text-5xl font-black leading-tight text-ink lg:text-7xl">
                A Shenzhen-based trip planner helping first-time visitors travel China more easily.
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-ink/70">
                I am based in Shenzhen and have experience in local travel operations, itinerary
                design and private trip planning. I understand the practical questions foreign
                visitors face when they come to China for the first time.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CTAButton>Plan My Trip</CTAButton>
                <WhatsAppButton />
              </div>
            </div>
            <div className="rounded-[2rem] border border-ink/10 bg-white p-5 shadow-soft">
              <div className="grid min-h-96 place-items-center rounded-[1.5rem] border border-dashed border-ink/20 bg-cream text-center">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.16em] text-ink/40">
                    Image placeholder
                  </p>
                  <p className="mt-3 text-lg font-black text-ink">Personal / Shenzhen city photo</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell grid gap-8 md:grid-cols-3">
            {[
              [
                "Local operations mindset",
                "The trip is planned around routes, timing, hotels, transfers, payment and support, not just attractions.",
              ],
              [
                "First-time visitor focus",
                "The service is designed for travelers who need China to feel understandable before they arrive.",
              ],
              [
                "Flexible private planning",
                "Routes can be adjusted around pace, interests, arrival city, family needs and travel dates.",
              ],
            ].map(([title, copy]) => (
              <article key={title} className="rounded-[1.5rem] border border-ink/10 bg-cream p-6">
                <h2 className="text-2xl font-black text-ink">{title}</h2>
                <p className="mt-4 text-sm leading-7 text-ink/70">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-forest py-16 text-white lg:py-24">
          <div className="section-shell max-w-4xl">
            <p className="eyebrow">What I help with</p>
            <h2 className="mt-4 text-4xl font-black leading-tight lg:text-5xl">
              I am not only selling attractions. I help solve the route, payment, transport, hotel,
              language and local support questions.
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/70">
              The goal is a China trip that feels practical, flexible and real. You can start from
              Hong Kong, Shenzhen or Guangzhou, then build a route that fits your pace.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
