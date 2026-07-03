import Image from "next/image";
import { CTAButton } from "@/components/CTAButton";
import { getTripImageAsset } from "@/lib/imageAssets";
import type { Trip } from "@/lib/trips";

type TripCardProps = {
  trip: Trip;
  compact?: boolean;
};

export function TripCard({ trip, compact = false }: TripCardProps) {
  const image = getTripImageAsset(trip.slug);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white shadow-soft">
      <div className="relative min-h-52 overflow-hidden bg-forest text-white">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 33vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/88 via-ink/25 to-ink/5" />
        <div className="absolute left-5 top-5">
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur">
            {trip.duration}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="max-w-[92%] text-2xl font-black leading-[1.12]">{trip.title}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-6 text-ink/70">{trip.subtitle}</p>
        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink/45">Best for</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {trip.bestFor.slice(0, compact ? 3 : 5).map((item) => (
              <span key={item} className="rounded-full bg-cream px-3 py-1 text-xs font-semibold">
                {item}
              </span>
            ))}
          </div>
        </div>
        <ul className="mt-5 grid gap-2 text-sm text-ink/70">
          {trip.highlights.slice(0, compact ? 4 : 7).map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-orange" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <p className="mb-4 text-sm font-black text-ink">{trip.price}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <CTAButton className="min-h-11 px-4 text-xs">Ask for Quote</CTAButton>
            <CTAButton href="#sample-trips" variant="ghost" className="min-h-11 px-4 text-xs">
              View Sample
            </CTAButton>
          </div>
        </div>
      </div>
    </article>
  );
}
