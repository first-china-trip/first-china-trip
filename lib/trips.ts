export type Trip = {
  slug: string;
  title: string;
  duration: string;
  subtitle: string;
  bestFor: string[];
  highlights: string[];
  price: string;
  featured?: boolean;
  visualLabel: string;
};

export const trips: Trip[] = [
  {
    slug: "shenzhen-local-life-tour",
    title: "Shenzhen Local Life Tour",
    duration: "Half-day / 1 day",
    subtitle: "See the real modern China in half a day or one day.",
    bestFor: [
      "Hong Kong visitors",
      "Business travelers",
      "Short-stay travelers",
      "First-time visitors",
    ],
    highlights: [
      "Local breakfast or Cantonese food",
      "Metro or taxi experience",
      "Supermarket and local mall",
      "Tech market or modern city area",
      "Hotpot or local dinner",
      "Citywalk",
      "Payment setup guidance",
      "Optional hotel or border pickup",
    ],
    price: "From USD ___ per person",
    featured: true,
    visualLabel: "Modern China in one day",
  },
  {
    slug: "hong-kong-shenzhen-4-days",
    title: "Hong Kong + Shenzhen 4 Days",
    duration: "4 days",
    subtitle: "The easiest first step into Mainland China from Hong Kong.",
    bestFor: [
      "First-time visitors",
      "Couples",
      "Families",
      "Visa-free travelers",
      "Hong Kong extension travelers",
    ],
    highlights: [
      "Hong Kong arrival",
      "Cross-border planning",
      "Shenzhen local life",
      "Local food and shopping",
      "Flexible private support",
      "Payment and transport guidance",
      "Optional private car / local assistant",
    ],
    price: "From USD ___ per person based on 2 travelers",
    featured: true,
    visualLabel: "Hong Kong to Mainland China",
  },
  {
    slug: "shenzhen-guangzhou-guilin-6-days",
    title: "Shenzhen + Guangzhou + Guilin 6 Days",
    duration: "6 days",
    subtitle: "Modern China, Cantonese culture and classic Chinese landscapes.",
    bestFor: [
      "First-time China visitors",
      "Food lovers",
      "Couples",
      "Families",
      "Travelers avoiding rushed big-city routes",
    ],
    highlights: [
      "Shenzhen modern city experience",
      "Guangzhou food culture",
      "High-speed train experience",
      "Guilin / Yangshuo nature",
      "Relaxed private pace",
      "Hotel and transfer support",
      "Local guide or assistant arrangement",
    ],
    price: "From USD ___ per person based on 2 travelers",
    featured: true,
    visualLabel: "City, food and landscapes",
  },
  {
    slug: "china-first-timer-private-tour-7-days",
    title: "China First-Timer Private Tour 7 Days",
    duration: "7 days",
    subtitle: "A flexible first China route built around your arrival city and pace.",
    bestFor: ["First-time visitors", "Couples", "Friends", "Comfort-focused travelers"],
    highlights: [
      "Route planning around your arrival city",
      "Private guide or local assistant options",
      "Hotels and transfers arranged around your pace",
      "Payment, train and local food guidance",
    ],
    price: "From USD ___ per person based on 2 travelers",
    visualLabel: "Custom first China route",
  },
  {
    slug: "china-family-private-tour",
    title: "China Family Private Tour",
    duration: "5-10 days",
    subtitle: "A slower, safer and more comfortable private trip for families.",
    bestFor: ["Families with kids", "Multi-generation trips", "School holiday travelers"],
    highlights: [
      "Family-friendly pacing",
      "Comfortable hotel area suggestions",
      "Private transfers when useful",
      "Flexible rest time and easy food options",
    ],
    price: "From USD ___ per person based on family size",
    visualLabel: "Family-friendly China",
  },
  {
    slug: "240-hour-visa-free-china-stopover",
    title: "240-Hour Visa-Free China Stopover",
    duration: "3-6 days",
    subtitle: "A short Mainland China route for eligible stopover travelers.",
    bestFor: ["Transit travelers", "Hong Kong visitors", "Short-stay travelers"],
    highlights: [
      "Possible stopover route planning",
      "Arrival and departure city review",
      "Compact private itinerary",
      "Travel rules reminder before departure",
    ],
    price: "From USD ___ per person based on route",
    visualLabel: "Short China stopover",
  },
];

export const featuredTrips = trips.filter((trip) => trip.featured);
