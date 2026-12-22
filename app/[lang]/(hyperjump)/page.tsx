import { ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  BreadcrumbJsonLd,
  FAQJsonLd,
  LocalBusinessJsonLd,
  OrganizationJsonLd
} from "next-seo";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import data from "@/data.json";
import { dynamicOpengraph } from "@/lib/default-metadata";
import { isExternalUrl } from "@/lib/is-external-url";
import {
  supportedLanguages,
  type SupportedLanguage
} from "@/locales/.generated/types";
import {
  mainServicesHeading,
  mainServicesDesc,
  mainServicesEyebrow,
  mainCaseStudiesHeading,
  mainCaseStudiesDesc,
  mainCaseStudiesEyebrow,
  mainProductsEyebrow,
  mainProductsHeading,
  mainProductsDesc,
  mainFrontierNewsCtaEyebrow,
  mainFrontierNewsCtaHeading,
  mainFrontierNewsCtaDesc,
  mainFrontierNewsCtaCta,
  mainProjectHeading,
  mainProjectDesc,
  mainFaqHeading,
  mainFaqDesc,
  mainViewMore,
  mainHeroDesc,
  mainCaseStudiesCtaHeading,
  mainCaseStudiesCtaDesc,
  mainCaseStudiesCtaExploreOurCaseStudies,
  mainHeroHeading,
  mainFaqLearnMore,
  mainFaqEyebrow,
  mainExploreOurServices,
  mainViewCaseStudies,
  mainLearnMore,
  mainViewOnGithub,
  mainHome
} from "@/locales/.generated/strings";

import { AnimatedLines } from "./components/animated-lines";
import { CaseStudyCarousel } from "./components/case-study-carousel";
import { Clients } from "./components/clients";
import { Location } from "./components/location";
import {
  SectionReveal,
  StaggerItem,
  StaggerContainer
} from "./components/motion-wrappers";
import {
  getCaseStudies,
  getFaqs,
  getProject,
  location,
  services
} from "./data";
import { AiWorkshopTeaser } from "./ai-workshop/workshop-teaser";
import { getFeaturedProducts } from "./products/get-featured-products";
import { getProductBySlug } from "./products/get-product-by-slug";

const { github, socials, title, url } = data;

type HomeParams = {
  lang: SupportedLanguage;
};

export async function generateMetadata(props: {
  params: Promise<HomeParams>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  const meta: Metadata = {
    title: mainHeroHeading(lang),
    description: mainHeroDesc(lang),
    alternates: {
      canonical: `${url}/${lang}`,
      languages: (supportedLanguages as SupportedLanguage[]).reduce(
        (acc, l) => {
          acc[l] = `${url}/${l}`;
          return acc;
        },
        {} as Record<string, string>
      )
    }
  };

  return dynamicOpengraph(meta);
}

export const generateStaticParams = async () => {
  return supportedLanguages.map((lang) => ({ lang }));
};

type HomeProps = {
  params: Promise<HomeParams>;
};

export default async function MainPage({ params }: HomeProps) {
  const { lang } = await params;
  return (
    <>
      <Hero lang={lang} />
      <Services lang={lang} />
      <AiWorkshopTeaser lang={lang} />
      <CaseStudies lang={lang} />
      <FeaturedProducts lang={lang} />
      <OpenSourceProducts lang={lang} />
      <Faqs lang={lang} />
      <Location lang={lang} location={location} />
      <JsonLd lang={lang} />
    </>
  );
}

function Hero({ lang }: HomeParams) {
  return (
    <section
      id="hero"
      className="bg-hero-premium relative overflow-hidden text-white">
      <div className="pointer-events-none absolute -top-30 left-1/2 h-87.5 w-175 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.3)_0%,rgba(99,91,255,0.08)_40%,transparent_70%)] blur-[60px]" />
      <div className="hero-glow animate-glow top-1/4 left-1/2 -translate-x-1/2" />
      <div className="hero-glow animate-glow -top-32 right-0 [animation-delay:1.5s]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-40 pb-20 md:px-20 md:pt-52 md:pb-28 xl:px-0">
        <div className="max-w-4xl text-center">
          <h1 className="mb-6 text-5xl leading-[1.08] font-semibold tracking-tight md:text-7xl lg:text-[5.25rem]">
            {mainHeroHeading(lang)}
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed font-medium text-white/70 md:text-xl">
            {mainHeroDesc(lang)}
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Button
            asChild
            className="bg-hyperjump-blue hover:bg-hyperjump-blue/90 h-12 rounded-full px-8 text-base font-medium text-white shadow-lg shadow-[#635BFF]/25 transition-all duration-200 hover:scale-[1.02] hover:shadow-xl hover:shadow-[#635BFF]/30">
            <Link href={`/${lang}/services`}>
              {mainExploreOurServices(lang)}
              <ArrowRightIcon className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-12 rounded-full border-white/20 bg-white/5 px-8 text-base font-medium text-white backdrop-blur-sm transition-all duration-200 hover:scale-[1.02] hover:border-white/30 hover:bg-white/10 hover:text-white">
            <Link href={`/${lang}/case-studies`}>
              {mainViewCaseStudies(lang)}
            </Link>
          </Button>
        </div>

        <div className="mt-20 w-full">
          <Clients clients={data.clients} lang={lang} />
        </div>
      </div>
    </section>
  );
}

function Services({ lang }: HomeParams) {
  const serviceList = services(lang);
  const [featured, ...rest] = serviceList;

  return (
    <section id="services" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-20 md:px-20 md:py-28 xl:px-0">
        <SectionReveal>
          <div className="mb-16 text-center">
            <span className="text-hyperjump-blue mb-4 inline-block text-xs font-semibold tracking-[0.2em] uppercase">
              {mainServicesEyebrow(lang)}
            </span>
            <h2 className="text-hyperjump-black mx-auto max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl lg:text-[3.5rem]">
              {mainServicesHeading(lang)}
            </h2>
            <p className="text-hyperjump-gray mx-auto mt-5 max-w-xl text-lg leading-relaxed">
              {mainServicesDesc(lang)}
            </p>
          </div>
        </SectionReveal>

        {featured && (
          <SectionReveal>
            <Link
              href={`/${lang}/services/${featured.slug}`}
              className="bg-cta-premium group relative mb-6 flex flex-col gap-6 overflow-hidden rounded-2xl p-8 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#635BFF]/20 md:flex-row md:items-center md:p-10 lg:p-12 lg:py-32">
              <AnimatedLines className="pointer-events-none absolute inset-0 h-full w-full opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
              <div className="hero-glow animate-glow top-0 right-0 h-100! w-100! transition-opacity duration-500 group-hover:opacity-80" />
              <div className="relative z-10 flex-1">
                <h3 className="mb-3 text-2xl font-semibold text-white md:text-3xl">
                  {featured.title}
                </h3>
                <p className="max-w-lg text-base leading-relaxed text-white/60">
                  {featured.description}
                </p>
              </div>
              <div className="relative z-10 shrink-0">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 group-hover:border-white/40 group-hover:bg-white group-hover:text-[#0A0E27]">
                  {mainLearnMore(lang)}
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </SectionReveal>
        )}

        <StaggerContainer className="grid gap-5 md:grid-cols-2">
          {rest.map(({ description, iconUrl, slug, title }, idx) => (
            <StaggerItem key={slug}>
              <Link
                href={`/${lang}/services/${slug}`}
                className="group flex h-full flex-col rounded-2xl border border-black/6 bg-gray-100/35 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/6">
                {iconUrl && (
                  <img src={iconUrl} alt={title} className="mb-4 h-12 w-12" />
                )}
                <h3 className="text-hyperjump-black mb-2 text-xl font-semibold">
                  {title}
                </h3>
                <p className="text-hyperjump-gray mb-6 flex-1 text-[15px] leading-relaxed">
                  {description}
                </p>
                <span className="text-hyperjump-blue inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 group-hover:gap-2.5">
                  {mainLearnMore(lang)}
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <SectionReveal>
          <div className="mt-12 flex w-full items-center justify-center">
            <Button
              variant="outline"
              className="text-hyperjump-blue border-hyperjump-blue/20 hover:bg-hyperjump-blue h-11 rounded-full px-8 font-semibold transition-all duration-200 hover:scale-[1.02] hover:text-white"
              asChild>
              <Link href={`/${lang}/services`}>{mainViewMore(lang)}</Link>
            </Button>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

function CaseStudies({ lang }: HomeParams) {
  const caseStudies = getCaseStudies(lang);

  return (
    <section id="case-studies" className="bg-hyperjump-surface scroll-mt-20">
      <div className="mx-auto max-w-5xl px-4 py-20 md:px-20 md:py-28 xl:px-0">
        <SectionReveal>
          <div className="mb-16 text-center">
            <span className="text-hyperjump-blue mb-4 inline-block text-xs font-semibold tracking-[0.2em] uppercase">
              {mainCaseStudiesEyebrow(lang)}
            </span>
            <h2 className="text-hyperjump-black mx-auto max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl lg:text-[3.5rem]">
              {mainCaseStudiesHeading(lang)}
            </h2>
            <p className="text-hyperjump-gray mx-auto mt-5 max-w-xl text-lg leading-relaxed">
              {mainCaseStudiesDesc(lang)}
            </p>
          </div>
        </SectionReveal>

        <SectionReveal>
          <CaseStudyCarousel caseStudies={caseStudies} lang={lang} />
        </SectionReveal>

        <SectionReveal>
          <div className="bg-cta-premium relative mt-16 w-full overflow-hidden rounded-2xl">
            <div className="hero-glow animate-glow top-0 right-0 h-100! w-100!" />
            <div className="relative flex flex-col items-center justify-center px-8 py-16 text-center md:py-20">
              <h3 className="mb-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                {mainCaseStudiesCtaHeading(lang)}
              </h3>
              <p className="mt-2 max-w-lg text-lg text-white/60">
                {mainCaseStudiesCtaDesc(lang)}
              </p>
              <Button
                asChild
                className="mt-8 h-12 rounded-full border border-white/20 bg-white/10 px-8 text-base font-medium text-white backdrop-blur-sm transition-all duration-200 hover:scale-[1.02] hover:bg-white/20">
                <Link href={`${lang}/case-studies`}>
                  {mainCaseStudiesCtaExploreOurCaseStudies(lang)}
                  <ArrowRightIcon className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

const PROJECT_HOVER_ANIMATIONS = [
  "oss-hover-pulse-grow",
  "oss-hover-wiggle",
  "oss-hover-stretch-x"
];

/**
 * Homepage section showcasing commercial products selected via FEATURED_PRODUCT_SLUGS.
 *
 * @param lang - Active locale for copy and product catalog
 */
function FeaturedProducts({ lang }: HomeParams) {
  const products = getFeaturedProducts(lang);

  return (
    <section id="products" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-20 md:px-20 md:py-28 xl:px-0">
        <SectionReveal>
          <div className="mb-16 text-center">
            <span className="text-hyperjump-blue mb-4 inline-block text-xs font-semibold tracking-[0.2em] uppercase">
              {mainProductsEyebrow(lang)}
            </span>
            <h2 className="text-hyperjump-black mx-auto max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl lg:text-[3.5rem]">
              {mainProductsHeading(lang)}
            </h2>
            <p className="text-hyperjump-gray mx-auto mt-5 max-w-xl text-lg leading-relaxed">
              {mainProductsDesc(lang)}
            </p>
          </div>
        </SectionReveal>

        <StaggerContainer className="grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <StaggerItem key={product.slug}>
              <a
                href={product.urlLearnMore}
                {...(product.urlLearnMore && isExternalUrl(product.urlLearnMore)
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex h-full flex-col rounded-2xl border border-black/6 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/6">
                {product.image && (
                  <div className="bg-hyperjump-surface -mx-7 -mt-7 mb-5 flex h-48 items-center justify-center overflow-hidden rounded-t-2xl">
                    <img
                      src={product.image}
                      loading="lazy"
                      decoding="async"
                      alt={product.title}
                      className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                )}
                <h3 className="text-hyperjump-black mb-2 text-xl font-semibold">
                  {product.title}
                </h3>
                <p
                  className="text-hyperjump-gray mb-6 flex-1 text-[15px] leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
                <span className="text-hyperjump-blue inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 group-hover:gap-2.5">
                  {mainLearnMore(lang)}
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FrontierNewsPromo lang={lang} />

        <SectionReveal>
          <div className="mt-12 flex w-full items-center justify-center">
            <Button
              variant="outline"
              className="text-hyperjump-blue border-hyperjump-blue/20 hover:bg-hyperjump-blue h-11 rounded-full px-8 font-semibold transition-all duration-200 hover:scale-[1.02] hover:text-white"
              asChild>
              <Link href={`/${lang}/products`}>{mainViewMore(lang)}</Link>
            </Button>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

const FRONTIER_NEWS_SLUG = "frontier-news";
const FRONTIER_NEWS_FALLBACK_URL = "https://frontiernews.tech/";

/**
 * Brief homepage promo for Frontier News under the products grid.
 *
 * @param lang - Active locale for promo copy
 * @param getProduct - Optional product lookup; defaults to getProductBySlug
 */
function FrontierNewsPromo({
  lang,
  getProduct = getProductBySlug
}: HomeParams & {
  getProduct?: typeof getProductBySlug;
}) {
  const product = getProduct(lang, FRONTIER_NEWS_SLUG);
  const href = product?.urlLearnMore ?? FRONTIER_NEWS_FALLBACK_URL;
  const image = product?.image ?? "/images/products/frontier-news.svg";

  return (
    <SectionReveal>
      <a
        id="frontier-news"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-cta-premium group relative mt-10 flex flex-col gap-6 overflow-hidden rounded-2xl p-8 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#635BFF]/20 md:flex-row md:items-center md:p-10">
        <div className="hero-glow animate-glow top-0 right-0 h-100! w-100! transition-opacity duration-500 group-hover:opacity-80" />
        <div className="relative z-10 flex shrink-0 items-center justify-center md:w-48">
          <img
            src={image}
            loading="lazy"
            decoding="async"
            alt={mainFrontierNewsCtaHeading(lang)}
            className="h-28 w-auto rounded-xl bg-white/95 object-contain p-3 shadow-lg shadow-black/20 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div className="relative z-10 flex-1">
          <span className="mb-3 inline-block text-xs font-semibold tracking-[0.2em] text-yellow-300 uppercase">
            {mainFrontierNewsCtaEyebrow(lang)}
          </span>
          <h3 className="mb-3 text-2xl font-semibold text-white md:text-3xl">
            {mainFrontierNewsCtaHeading(lang)}
          </h3>
          <p className="max-w-xl text-base leading-relaxed text-white/60">
            {mainFrontierNewsCtaDesc(lang)}
          </p>
        </div>
        <div className="relative z-10 shrink-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 group-hover:border-white/40 group-hover:bg-white group-hover:text-[#0A0E27]">
            {mainFrontierNewsCtaCta(lang)}
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </a>
    </SectionReveal>
  );
}

function OpenSourceProducts({ lang }: HomeParams) {
  const projects = getProject(lang);

  return (
    <section id="open-source" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-20 md:px-20 md:py-28 xl:px-0">
        <SectionReveal>
          <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="text-hyperjump-black text-4xl font-semibold tracking-tight md:text-5xl">
              {mainProjectHeading(lang)}
            </h2>
            <p className="text-hyperjump-gray max-w-md text-left text-lg md:text-right">
              <span
                dangerouslySetInnerHTML={{ __html: mainProjectDesc(lang) }}
              />
            </p>
          </div>
        </SectionReveal>

        <StaggerContainer className="grid gap-5 md:grid-cols-3">
          {projects.map((project, idx) => (
            <StaggerItem key={project.title}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="oss-card group flex h-full flex-col rounded-2xl border border-black/6 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/6">
                {project.image && (
                  <div className="bg-hyperjump-surface -mx-7 -mt-7 mb-5 h-48 overflow-hidden rounded-t-2xl">
                    <img
                      src={project.image}
                      loading="lazy"
                      decoding="async"
                      alt={project.title}
                      className={`h-full w-full scale-105 object-cover ${PROJECT_HOVER_ANIMATIONS[idx] ?? ""}`}
                    />
                  </div>
                )}
                <h3 className="text-hyperjump-black mb-2 text-xl font-semibold">
                  {project.title}
                </h3>
                <p className="text-hyperjump-gray mb-6 flex-1 text-[15px] leading-relaxed">
                  {project.description}
                </p>
                <span className="text-hyperjump-blue inline-flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 group-hover:gap-2.5">
                  {mainViewOnGithub(lang)}
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <SectionReveal>
          <div className="mt-12 flex w-full items-center justify-center">
            <Button
              variant="outline"
              className="text-hyperjump-blue border-hyperjump-blue/20 hover:bg-hyperjump-blue h-11 rounded-full px-8 font-semibold transition-all duration-200 hover:scale-[1.02] hover:text-white"
              asChild>
              <Link href={github} target="_blank" rel="noreferrer noopener">
                {mainViewMore(lang)}
              </Link>
            </Button>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

function Faqs({ lang }: HomeParams) {
  return (
    <section id="faqs" className="bg-hyperjump-navy relative scroll-mt-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-4 py-20 md:px-20 md:py-28 xl:px-0">
        <SectionReveal>
          <div className="mb-12 text-center">
            <span className="mb-4 inline-block text-xs font-semibold tracking-[0.2em] text-yellow-300 uppercase">
              {mainFaqEyebrow(lang)}
            </span>
            <h2 className="mb-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
              {mainFaqHeading(lang)}
            </h2>
            <p className="mx-auto max-w-lg text-lg text-white/60">
              {mainFaqDesc(lang)}
            </p>
          </div>
        </SectionReveal>

        <SectionReveal>
          <Accordion type="single" collapsible className="w-full">
            {getFaqs(lang).map((item, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border-b border-white/10 py-1">
                <AccordionTrigger className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-lg font-medium text-white no-underline transition hover:no-underline focus:no-underline md:text-xl">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-white/60 md:text-lg">
                  {item.answer}
                  {item?.url && (
                    <Link
                      href={item.url}
                      className="text-hyperjump-blue mt-3 inline-flex items-center gap-1.5 pl-2 text-base font-semibold transition-all duration-200 hover:gap-2.5">
                      {mainFaqLearnMore(lang)}
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SectionReveal>
      </div>
    </section>
  );
}

function JsonLd({ lang }: HomeParams) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          {
            name: mainHome(lang),
            item: `${url}/${lang}`
          }
        ]}
      />
      <JsonLdOrganization />
      <JsonLdLocalBusiness />
      <FAQJsonLd questions={getFaqs(lang)} />
    </>
  );
}

function JsonLdOrganization() {
  const {
    address: { countryCode, locality, region, postalCode, street },
    email,
    title
  } = location;
  return (
    <OrganizationJsonLd
      name={title}
      url={url}
      logo={`${url}/images/hyperjump-colored.png`}
      address={{
        streetAddress: `${title}, ${street}`,
        addressLocality: locality,
        addressRegion: region,
        postalCode,
        addressCountry: countryCode
      }}
      contactPoint={[
        {
          email,
          contactType: "Sales"
        }
      ]}
      sameAs={socials.map(({ url }) => url)}
    />
  );
}

function JsonLdLocalBusiness() {
  const {
    address: { countryCode, locality, region, postalCode, street },
    geo: { latitude, longitude },
    imageUrl,
    title
  } = location;

  return (
    <LocalBusinessJsonLd
      type="ProfessionalService"
      name={title}
      image={`${url}${imageUrl}`}
      address={{
        streetAddress: `${title}, ${street}`,
        addressLocality: locality,
        addressRegion: region,
        postalCode,
        addressCountry: countryCode
      }}
      geo={{
        latitude,
        longitude
      }}
      url={url}
      sameAs={socials.map(({ url }) => url)}
    />
  );
}
