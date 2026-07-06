import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TrackedCTAButton } from "@/components/TrackedCTAButton";
import { ZhInquiryForm } from "@/components/ZhInquiryForm";
import { imageAssets } from "@/lib/imageAssets";
import { siteConfig } from "@/lib/siteConfig";
import {
  zhFamilyPoints,
  zhFaqs,
  zhFeaturedTrips,
  zhHeroHighlights,
  zhPageMeta,
  zhPainPoints,
  zhSolutionItems,
  zhTrustBadges,
  zhWhyRoute,
} from "@/lib/zhSiteContent";

export const metadata: Metadata = {
  title: zhPageMeta.title,
  description: zhPageMeta.description,
  openGraph: {
    title: zhPageMeta.title,
    description: zhPageMeta.description,
    url: siteConfig.zhCampaignPath,
    images: [
      {
        url: imageAssets.heroShenzhenBlueHour.src,
        alt: imageAssets.heroShenzhenBlueHour.alt,
      },
    ],
  },
};

const headingStyles = {
  hero: "mt-5 max-w-4xl text-5xl font-black leading-[1.04] text-ink md:text-6xl lg:text-7xl",
  section: "mt-4 text-4xl font-black leading-[1.06] text-ink md:text-5xl",
  sectionInverse: "mt-4 text-4xl font-black leading-[1.06] text-white md:text-5xl",
};

export default function SgMyChinesePrivateTripPage() {
  return (
    <>
      <ZhHeader />
      <main>
        <section className="overflow-hidden bg-cream">
          <div className="section-shell grid gap-10 pb-16 pt-10 lg:grid-cols-[1.03fr_0.97fr] lg:items-center lg:pb-24 lg:pt-16">
            <div>
              <p className="eyebrow">新马华人 · 海外华人 · 中国私家小团</p>
              <h1 className={headingStyles.hero}>新马华人轻松玩中国，不跟赶场团</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">
                从香港、深圳或广州进入中国大陆，安排私家小团、本地生活体验、亲子家庭路线，以及支付、交通、酒店、用车和中英文协助。
              </p>
              <div className="mt-5 grid gap-2 text-base font-black text-forest sm:grid-cols-3">
                {zhHeroHighlights.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <TrackedCTAButton
                  href="#inquiry"
                  eventName="zh_sg_my_route_idea_click"
                  className="sm:w-auto"
                >
                  免费获取中国路线建议
                </TrackedCTAButton>
                <TrackedCTAButton
                  href={siteConfig.zhWhatsappUrl}
                  eventName="zh_sg_my_whatsapp_click"
                  variant="secondary"
                  className="sm:w-auto"
                >
                  WhatsApp 咨询
                </TrackedCTAButton>
                <TrackedCTAButton
                  href="#sample-trips"
                  eventName="zh_sg_my_quote_click"
                  variant="ghost"
                  className="sm:w-auto"
                >
                  查看推荐路线
                </TrackedCTAButton>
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
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-white/10" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 p-4 backdrop-blur">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-orange">
                    Shenzhen gateway
                  </p>
                  <p className="mt-2 text-sm font-bold leading-6 text-ink/75">
                    从香港顺路进入深圳，先轻松体验现代中国和本地生活。
                  </p>
                </div>
              </div>

              <div className="rounded-[2rem] border border-ink/10 bg-forest p-5 text-white shadow-soft">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                    路线建议
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">
                    SG / MY Chinese
                  </span>
                </div>
                <div className="mt-8 grid gap-4">
                  <HeroCardRow label="路线建议" value="香港 → 深圳 → 广州 / 桂林" />
                  <HeroCardRow
                    label="适合人群"
                    value="新马华人家庭、外国配偶、朋友同行、短假期游客"
                  />
                  <HeroCardRow label="我们协助" value="支付、交通、酒店、用车、导游、本地体验" />
                  <HeroCardRow label="回复时间" value="收到信息后 24 小时内给出初步路线建议" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell">
            <div className="max-w-3xl">
              <p className="eyebrow">真正麻烦的是细节</p>
              <h2 className={headingStyles.section}>
                不是不会中文就一定没问题，真正麻烦的是行程细节
              </h2>
              <p className="mt-5 text-lg leading-8 text-ink/65">
                路线顺不顺、节奏累不累、酒店住哪里、交通怎么接、支付怎么用，往往比语言本身更影响体验。
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {zhPainPoints.map((point) => (
                <article key={point} className="rounded-[1.5rem] border border-ink/10 bg-cream p-5">
                  <div className="mb-5 h-2 w-10 rounded-full bg-orange" />
                  <p className="text-base font-bold leading-7 text-ink">{point}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-forest py-16 lg:py-24">
          <div className="section-shell">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              <div>
                <p className="eyebrow text-orange">Local support</p>
                <h2 className={headingStyles.sectionInverse}>我们帮你把中国行程安排得更轻松</h2>
                <p className="mt-5 text-lg leading-8 text-white/72">
                  不做传统低价购物团，也不是把景点塞满。重点是让第一次进入中国大陆的人、带家人同行的人、带外国朋友同行的人，都能少花时间查资料，少踩坑。
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {zhSolutionItems.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.25rem] border border-white/10 bg-white/8 p-4 text-sm font-bold leading-6 text-white/88"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="sample-trips" className="scroll-mt-28 bg-cream py-16 lg:py-24">
          <div className="section-shell">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="eyebrow">Sample private routes</p>
                <h2 className={headingStyles.section}>适合新马华人的三条入门路线</h2>
              </div>
              <p className="max-w-md text-sm font-semibold leading-6 text-ink/60">
                价格为参考范围，最终会按人数、酒店、用车、导游和出行日期调整。
              </p>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {zhFeaturedTrips.map((trip) => (
                <article
                  key={trip.title}
                  className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-soft"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={trip.image.src}
                      alt={trip.image.alt}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 33vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/72 via-ink/12 to-transparent" />
                    <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-ink">
                      {trip.duration}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-black leading-tight text-white">{trip.title}</h3>
                      <p className="mt-1 text-sm font-bold text-white/78">{trip.englishTitle}</p>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-sm font-bold leading-6 text-ink/68">{trip.goodFor}</p>
                    <p className="mt-4 rounded-2xl bg-cream p-4 text-sm font-black leading-6 text-forest">
                      {trip.price}
                    </p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                      <TrackedCTAButton
                        href="#inquiry"
                        eventName="zh_sg_my_quote_click"
                        properties={{ trip: trip.title }}
                        className="px-4"
                      >
                        获取报价
                      </TrackedCTAButton>
                      <TrackedCTAButton
                        href={siteConfig.zhWhatsappUrl}
                        eventName="zh_sg_my_product_consult_click"
                        properties={{ trip: trip.title }}
                        variant="ghost"
                        className="px-4"
                      >
                        WhatsApp 咨询
                      </TrackedCTAButton>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative min-h-72 overflow-hidden rounded-[2rem] shadow-soft">
                <Image
                  src={imageAssets.shenzhenLocalLifeWaterfront.src}
                  alt={imageAssets.shenzhenLocalLifeWaterfront.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                />
              </div>
              <div className="grid gap-4">
                <div className="relative min-h-32 overflow-hidden rounded-[2rem] shadow-soft">
                  <Image
                    src={imageAssets.localFoodCantoneseDimSum.src}
                    alt={imageAssets.localFoodCantoneseDimSum.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                  />
                </div>
                <div className="relative min-h-32 overflow-hidden rounded-[2rem] shadow-soft">
                  <Image
                    src={imageAssets.metroCitywalkShenzhen.src}
                    alt={imageAssets.metroCitywalkShenzhen.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                  />
                </div>
              </div>
            </div>
            <div>
              <p className="eyebrow">Gateway route</p>
              <h2 className={headingStyles.section}>为什么建议从香港 / 深圳 / 广州开始？</h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {zhWhyRoute.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.25rem] border border-ink/10 bg-cream p-4 text-sm font-black leading-6 text-ink"
                  >
                    {item}
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm font-semibold leading-7 text-ink/62">
                不是说北京、上海、西安不好，而是第一阶段我们会优先把资源集中在大湾区和桂林路线，保证路线顺、响应快、交付更稳。
              </p>
            </div>
          </div>
        </section>

        <section className="bg-cream py-16 lg:py-24">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="eyebrow">Family friendly</p>
              <h2 className={headingStyles.section}>特别适合带家人、父母、孩子或外国朋友同行</h2>
              <p className="mt-6 text-xl font-black leading-8 text-forest">
                你负责享受旅程，我们负责把细节安排清楚。
              </p>
            </div>
            <div className="grid gap-3">
              {zhFamilyPoints.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.25rem] bg-white p-5 text-base font-bold text-ink shadow-soft"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell">
            <div className="max-w-3xl">
              <p className="eyebrow">Price guide</p>
              <h2 className={headingStyles.section}>价格先给范围，细节再按人数和酒店调整</h2>
              <p className="mt-5 text-lg leading-8 text-ink/65">
                最终报价会根据出行人数、酒店等级、用车安排、导游语言、旅行日期和具体路线确认。
              </p>
            </div>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {zhFeaturedTrips.map((trip) => (
                <div
                  key={trip.title}
                  className="rounded-[1.5rem] border border-ink/10 bg-cream p-5"
                >
                  <p className="text-lg font-black text-ink">{trip.title}</p>
                  <p className="mt-3 text-sm font-bold leading-6 text-forest">{trip.price}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cream py-16 lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="relative min-h-[25rem] overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-soft">
              <Image
                src={imageAssets.shenzhenLocalLifeWaterfront.src}
                alt={imageAssets.shenzhenLocalLifeWaterfront.alt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 p-4 backdrop-blur">
                <p className="text-sm font-black text-ink">深圳本地旅行规划支持</p>
                <p className="mt-1 text-xs font-bold text-ink/60">
                  Local planning support from Shenzhen
                </p>
              </div>
            </div>
            <div>
              <p className="eyebrow">About First China Trip</p>
              <h2 className={headingStyles.section}>
                深圳本地旅游从业者，为海外华人和外国朋友安排中国私家行程
              </h2>
              <p className="mt-5 text-lg leading-8 text-ink/68">
                我们基于深圳本地旅游操作资源，帮助第一次来中国、从香港 / 深圳 /
                广州入境的客人，把支付、交通、酒店、路线、本地体验和语言协助提前理顺。我们不做赶场式低价团，更重视真实体验、家庭节奏和灵活支持。
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {zhTrustBadges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-black text-forest"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-24">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">FAQ</p>
              <h2 className={headingStyles.section}>新马华人常见问题</h2>
            </div>
            <FaqAccordion items={zhFaqs} />
          </div>
        </section>

        <section id="inquiry" className="scroll-mt-28 bg-forest py-16 lg:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="eyebrow text-orange">Free route idea</p>
              <h2 className={headingStyles.sectionInverse}>免费获取你的中国路线建议</h2>
              <p className="mt-5 text-lg leading-8 text-white/72">
                发给我你的入境城市、日期、人数和最大顾虑，我会先整理一个适合你的初步路线方向，再通过
                WhatsApp 或 Email 回复。
              </p>
              <p className="mt-6 rounded-2xl bg-white/10 p-4 text-sm font-semibold leading-6 text-white/76">
                提醒：签证和入境政策请以官方信息为准。我们可以协助你理解路线选择，但不承诺任何免签或入境结果。
              </p>
            </div>
            <ZhInquiryForm />
          </div>
        </section>
      </main>
      <ZhFooter />
      <MobileStickyCta />
    </>
  );
}

function ZhHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/92 backdrop-blur">
      <div className="section-shell flex min-h-20 items-center justify-between gap-4 py-3">
        <Link href={siteConfig.zhCampaignPath} className="grid gap-0.5">
          <span className="text-lg font-black text-ink">{siteConfig.brandName}</span>
          <span className="text-xs font-semibold text-ink/55">新马华人中国私家行程</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-bold text-ink/70 md:flex">
          <Link href="#sample-trips" className="hover:text-orange">
            推荐路线
          </Link>
          <Link href="#inquiry" className="hover:text-orange">
            免费咨询
          </Link>
          <Link href={siteConfig.hkShenzhenCampaignPath} className="hover:text-orange">
            English Page
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <TrackedCTAButton
            href={siteConfig.zhWhatsappUrl}
            eventName="zh_sg_my_whatsapp_click"
            variant="ghost"
            className="hidden min-h-11 px-4 sm:inline-flex"
          >
            WhatsApp
          </TrackedCTAButton>
          <TrackedCTAButton
            href="#inquiry"
            eventName="zh_sg_my_route_idea_click"
            className="min-h-11 px-4"
          >
            获取路线建议
          </TrackedCTAButton>
        </div>
      </div>
    </header>
  );
}

function HeroCardRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 border-t border-white/10 pt-4 first:border-t-0 first:pt-0">
      <span className="text-xs font-black uppercase tracking-[0.14em] text-white/45">{label}</span>
      <span className="text-base font-bold leading-7 text-white">{value}</span>
    </div>
  );
}

function ZhFooter() {
  return (
    <footer className="bg-ink py-10 text-white">
      <div className="section-shell grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <p className="text-lg font-black">{siteConfig.brandName}</p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/60">
            面向新马华人、海外华人和外国朋友的中国私家小团规划。从香港、深圳、广州进入中国大陆，重点做好路线、支付、交通、酒店和本地体验。
          </p>
          <p className="mt-4 text-xs leading-5 text-white/45">
            入境政策会变化，签证和入境要求请以官方信息为准。
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-bold text-white/70">
          <Link href={siteConfig.hkShenzhenCampaignPath} className="hover:text-white">
            Hong Kong to Shenzhen Trip
          </Link>
          <Link href={siteConfig.zhCampaignPath} className="hover:text-white">
            新马华人中国私家团
          </Link>
          <Link href="#inquiry" className="hover:text-white">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-white/94 p-3 shadow-soft backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <TrackedCTAButton
          href="#inquiry"
          eventName="zh_sg_my_route_idea_click"
          className="min-h-12 px-3"
        >
          获取路线建议
        </TrackedCTAButton>
        <TrackedCTAButton
          href={siteConfig.zhWhatsappUrl}
          eventName="zh_sg_my_whatsapp_click"
          variant="secondary"
          className="min-h-12 px-3"
        >
          WhatsApp 咨询
        </TrackedCTAButton>
      </div>
    </div>
  );
}
