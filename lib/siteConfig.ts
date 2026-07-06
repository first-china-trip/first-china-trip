const whatsappMessage = `Hi, I'm interested in a Hong Kong to Shenzhen / Mainland China trip. 
My arrival city is: 
Travel dates: 
Number of travelers: 
Biggest concern:`;

const zhWhatsappMessage = `你好，我想咨询新马华人 / 海外华人中国私家行程。
入境城市：
出行日期：
出行人数：
护照国家：
是否有外国朋友 / 配偶同行：
最大顾虑：`;

export const siteConfig = {
  brandName: "First China Trip",
  slogan: "China made easy for first-time visitors.",
  headline: "Your First China Trip, Handled.",
  description:
    "Private China trips for first-time visitors entering through Hong Kong, Shenzhen or Guangzhou. We help with routes, payment, trains, hotels and local support.",
  baseUrl: "https://firstchinatrip.com",
  whatsappNumber: "8613159232901",
  whatsappDisplay: "+86 131 5923 2901",
  whatsappUrl: `https://wa.me/8613159232901?text=${encodeURIComponent(whatsappMessage)}`,
  zhWhatsappUrl: `https://wa.me/8613159232901?text=${encodeURIComponent(zhWhatsappMessage)}`,
  email: "hello@firstchinatrip.com",
  nav: [
    { label: "Trips", href: "/trips" },
    { label: "FAQ", href: "/china-travel-faq" },
    { label: "About", href: "/about" },
  ],
  campaignPath: "/campaign/first-china-trip",
  hkShenzhenCampaignPath: "/campaign/hong-kong-to-shenzhen",
  zhCampaignPath: "/campaign/sg-my-chinese-private-trip",
};

export type SiteConfig = typeof siteConfig;
