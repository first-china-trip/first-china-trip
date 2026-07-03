export type ImageAsset = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

export const imageAssets = {
  heroShenzhenBlueHour: {
    src: "/images/hero-shenzhen-blue-hour.png",
    alt: "Shenzhen skyline at blue hour with waterfront reflections",
    title: "Modern Shenzhen skyline",
    description: "A modern first Mainland China gateway from Hong Kong.",
  },
  shenzhenLocalLifeWaterfront: {
    src: "/images/shenzhen-local-life-waterfront.png",
    alt: "Travelers walking along a modern Shenzhen waterfront promenade",
    title: "Shenzhen local life and citywalk",
    description: "Modern city life, waterfront walks and easy local experiences.",
  },
  localFoodCantoneseDimSum: {
    src: "/images/local-food-cantonese-dim-sum.png",
    alt: "Cantonese dim sum and local food experience in South China",
    title: "Local food and dim sum",
    description: "Dim sum, tea and Cantonese food as part of a local China experience.",
  },
  metroCitywalkShenzhen: {
    src: "/images/metro-citywalk-shenzhen.png",
    alt: "Shenzhen metro and citywalk with modern skyline",
    title: "Metro and citywalk",
    description: "Easy urban travel with metro, citywalk and local support.",
  },
  guilinYangshuoRiverLandscape: {
    src: "/images/guilin-yangshuo-river-landscape.png",
    alt: "Guilin and Yangshuo river landscape with karst mountains",
    title: "Guilin and Yangshuo landscape",
    description: "Classic South China scenery after Shenzhen and Guangzhou.",
  },
} satisfies Record<string, ImageAsset>;

export function getTripImageAsset(slug: string): ImageAsset {
  const map: Record<string, ImageAsset> = {
    "shenzhen-local-life-tour": imageAssets.shenzhenLocalLifeWaterfront,
    "hong-kong-shenzhen-4-days": imageAssets.metroCitywalkShenzhen,
    "shenzhen-guangzhou-guilin-6-days": imageAssets.guilinYangshuoRiverLandscape,
  };

  return map[slug] ?? imageAssets.heroShenzhenBlueHour;
}
