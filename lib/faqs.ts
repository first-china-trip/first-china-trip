export type FaqItem = {
  question: string;
  answer: string;
  category?: string;
};

export const campaignFaqs: FaqItem[] = [
  {
    question: "Do I need a visa to visit China?",
    answer:
      "It depends on your passport country, arrival city, route, stay length and current policy. We can help you think through possible travel routes, but travelers should confirm official entry requirements before departure.",
  },
  {
    question: "Can foreigners use Alipay or WeChat Pay in China?",
    answer:
      "Many foreign travelers can link international cards to Alipay or WeChat Pay, but setup and acceptance may vary. We help you prepare before arrival and guide you after arrival.",
  },
  {
    question: "Can I enter Mainland China from Hong Kong?",
    answer:
      "Many travelers enter Mainland China from Hong Kong and continue to Shenzhen or Guangzhou. Requirements depend on nationality, route and current policy.",
  },
  {
    question: "Is Shenzhen worth visiting for foreigners?",
    answer:
      "Yes, especially for first-time visitors who want to see modern China, local food, metro life, shopping malls, tech areas and everyday city life without starting with an overwhelming long tour.",
  },
  {
    question: "Is this suitable for families?",
    answer:
      "Yes. We can design a slower, family-friendly pace with comfortable hotels, private transfers, flexible rest time and easy food options.",
  },
  {
    question: "Do you provide private guide and car?",
    answer:
      "Depending on city and itinerary, we can arrange English-speaking guide, local assistant, private car, transfers or flexible support.",
  },
  {
    question: "How much does a private China trip cost?",
    answer:
      "It depends on group size, hotel level, route, guide arrangement, transfers and season. Send your travel dates and group size, and we will suggest a route with a price range.",
  },
  {
    question: "Is this a fixed group tour?",
    answer:
      "No. These are private or customized trips. The route can be adjusted based on your pace, interests and arrival city.",
  },
];

export const faqCategories: { title: string; items: FaqItem[] }[] = [
  {
    title: "Visa & Entry",
    items: [
      campaignFaqs[0],
      campaignFaqs[2],
      {
        question: "Can you confirm if I qualify for visa-free entry?",
        answer:
          "We can help you understand possible routes and questions to check, but we do not guarantee visa-free entry. Travelers should confirm official entry requirements before departure.",
      },
    ],
  },
  {
    title: "Payment",
    items: [
      campaignFaqs[1],
      {
        question: "Should I bring cash to China?",
        answer:
          "Mobile payment is widely used, but it is still smart to keep a small amount of cash for backup. We help you prepare payment options before arrival.",
      },
      {
        question: "Can I use my foreign credit card everywhere?",
        answer:
          "International cards are accepted in some hotels and larger businesses, but not everywhere. Alipay or WeChat Pay is often more practical for daily spending.",
      },
    ],
  },
  {
    title: "Language",
    items: [
      {
        question: "Can I travel China without speaking Chinese?",
        answer:
          "Yes, but it is easier with local planning support. We help reduce language stress around hotels, transport, food, routes and day-to-day logistics.",
      },
      {
        question: "Do you arrange English-speaking guides?",
        answer:
          "Depending on city and itinerary, we can arrange an English-speaking guide or local assistant. Some routes may use a mix of guide, driver and remote support.",
      },
      {
        question: "Will restaurants and drivers speak English?",
        answer:
          "Some will, many will not. We can prepare restaurant ideas, address cards and local support so the trip feels easier.",
      },
    ],
  },
  {
    title: "Transportation",
    items: [
      {
        question: "Can you help book high-speed trains?",
        answer:
          "Yes. We can help plan high-speed train routes, station choices and timing. Booking details depend on your passport information, route and availability.",
      },
      {
        question: "Is it hard to travel from Hong Kong to Shenzhen?",
        answer:
          "For many travelers it is a practical route, but the best border crossing and transport plan depends on your hotel, luggage, passport and arrival time.",
      },
      {
        question: "Do I need a private car?",
        answer:
          "Not always. Shenzhen and Guangzhou have useful metro systems. Private cars are helpful for airport transfers, families, luggage-heavy days or multi-stop plans.",
      },
    ],
  },
  {
    title: "Hotels",
    items: [
      {
        question: "Which hotel area should I choose in Shenzhen?",
        answer:
          "It depends on whether you prefer border convenience, food, shopping, business districts or quieter stays. We help match hotel areas to your route.",
      },
      {
        question: "Do all hotels accept foreign guests?",
        answer:
          "Policies and practical handling may vary. We help you choose hotels that are more suitable for international travelers.",
      },
      {
        question: "Can you book hotels for me?",
        answer:
          "We can support hotel selection and trip planning. Final booking method can be adjusted based on your payment preference and package style.",
      },
    ],
  },
  {
    title: "Family Travel",
    items: [
      campaignFaqs[4],
      {
        question: "Can the itinerary include rest time?",
        answer:
          "Yes. A private trip can be designed with slower mornings, easy meals, flexible transport and fewer city changes.",
      },
      {
        question: "Is China safe for children?",
        answer:
          "Many families travel comfortably in China. We still plan carefully around transport, food, hotel location, rest time and local support.",
      },
    ],
  },
  {
    title: "Private Tours",
    items: [
      campaignFaqs[7],
      campaignFaqs[5],
      {
        question: "Can the route be customized?",
        answer:
          "Yes. You can start with one of the sample trips and adjust cities, pace, hotels, guide level and local experiences.",
      },
    ],
  },
  {
    title: "Safety",
    items: [
      {
        question: "Is China difficult for first-time visitors?",
        answer:
          "China can feel unfamiliar because of payment, language and transport systems, but with preparation and local support it can be much easier.",
      },
      {
        question: "What if my plan changes during the trip?",
        answer:
          "Private planning gives you more flexibility. We can help adjust timing, transport or daily plans where possible.",
      },
      {
        question: "Do you provide 24/7 support?",
        answer:
          "Trip support can be arranged depending on the itinerary and service package. The goal is to avoid leaving you alone with confusing logistics.",
      },
    ],
  },
  {
    title: "Food & Local Life",
    items: [
      {
        question: "Can I experience real local life instead of only tourist spots?",
        answer:
          "Yes. Shenzhen is especially good for modern local life, metro, malls, food, supermarkets, tech areas and everyday city experiences.",
      },
      {
        question: "Can you help with food preferences?",
        answer:
          "Yes. We can suggest easier food options, local specialties, Cantonese meals, hotpot or family-friendly restaurants.",
      },
      {
        question: "Is Shenzhen a good first look at China?",
        answer:
          "Yes. It is modern, convenient and connected to Hong Kong, Guangzhou and Guilin, making it a practical first Mainland China stop.",
      },
    ],
  },
];
