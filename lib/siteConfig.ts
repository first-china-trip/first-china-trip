const whatsappMessage = `Hi, I’m interested in a Hong Kong to Shenzhen / Mainland China trip. 
My arrival city is: 
Travel dates: 
Number of travelers: 
Biggest concern:`;

export const siteConfig = {
  brandName: "First China Trip",
  slogan: "China made easy for first-time visitors.",
  headline: "Your First China Trip, Handled.",
  description:
    "Private China trips for first-time visitors entering through Hong Kong, Shenzhen or Guangzhou. We help with routes, payment, trains, hotels and local support.",
  baseUrl: "https://firstchinatrip.com",
  whatsappDisplay: "+86 131 5923 2901",
  whatsappUrl: `https://wa.me/8613159232901?text=${encodeURIComponent(whatsappMessage)}`,
  email: "hello@firstchinatrip.com",
  nav: [
    { label: "Trips", href: "/trips" },
    { label: "FAQ", href: "/china-travel-faq" },
    { label: "About", href: "/about" },
  ],
  campaignPath: "/campaign/first-china-trip",
};

export type SiteConfig = typeof siteConfig;
