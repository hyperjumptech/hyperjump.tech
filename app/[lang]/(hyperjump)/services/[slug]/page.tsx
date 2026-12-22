import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd, FAQJsonLd } from "next-seo";

import ButtonCTA from "@/app/components/cta-button";
import { GridItemsTitle } from "@/app/components/grid-items";
import WebpImage from "@/app/components/webp-image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import data from "@/data.json";
import { dynamicOpengraph } from "@/lib/default-metadata";
import type { SupportedLanguage } from "@/locales/.generated/types";
import { supportedLanguages } from "@/locales/.generated/types";
import {
  aiLearnMore,
  aiProductsDescription,
  aiProductsTitle,
  servicesCaseStudies,
  servicesHowItWorks,
  servicesRequestDemo,
  servicesWhatWeDeliver,
  servicesWhatYouGet,
  servicesWhoIsItFor,
  servicesWhyHyperjump,
  aiFaqDesc,
  aiFaqHeading,
  mainHome,
  mainServicesLabel
} from "@/locales/.generated/strings";

import { NewsletterSection } from "./components/newsletter-section";
import { AnimatedLines } from "../../components/animated-lines";
import { CaseStudyCard } from "../../components/case-study-card";
import { SectionReveal } from "../../components/motion-wrappers";
import type { CaseStudy, Service } from "../../data";
import { serviceBySlug, ServiceSlug } from "../../data";

const { url } = data;

type LangProps = {
  lang: SupportedLanguage;
};

type Params = { slug: string } & LangProps;

export async function generateMetadata(props: {
  params: Promise<{ slug: ServiceSlug } & LangProps>;
}): Promise<Metadata> {
  const { lang, slug } = await props.params;
  const service = serviceBySlug({ lang, slug });
  const meta: Metadata = {
    title: `${mainServicesLabel(lang)} - ${service?.title ?? ""}`,
    description: service?.description ?? "",
    alternates: {
      canonical: `${url}/${lang}/services/${service?.slug}`,
      languages: (supportedLanguages as SupportedLanguage[]).reduce(
        (acc, l) => {
          acc[l] = `${url}/${l}/services/${service?.slug}`;
          return acc;
        },
        {} as Record<string, string>
      )
    }
  };

  return dynamicOpengraph(meta);
}

export const generateStaticParams = async () => {
  return Object.values(ServiceSlug).reduce<Params[]>(
    (acc, slug) => [
      ...acc,
      ...supportedLanguages.map((lang) => ({ slug, lang }))
    ],
    []
  );
};

type ServiceDetailProps = {
  params: Promise<Params>;
};

export default async function ServiceDetail({ params }: ServiceDetailProps) {
  const { lang, slug } = await params;
  const service = serviceBySlug({ lang, slug: slug as ServiceSlug });

  if (!service) {
    notFound();
  }

  return (
    <>
      <Hero
        lang={lang}
        hero={{ heading: service.title, subheading: service.shortDescription }}
      />
      <About lang={lang} service={service} />
      <WhoIsIt lang={lang} service={service} />
      <WhatWeDeliver lang={lang} service={service} />
      <Product lang={lang} service={service} />
      <HowItWorks lang={lang} service={service} />
      <WhatYouGet lang={lang} service={service} />
      <WhyUs lang={lang} service={service} />
      {slug === ServiceSlug.InferenceAI && <NewsletterSection lang={lang} />}
      <Faqs lang={lang} service={service} />
      <CaseStudies caseStudies={service.caseStudies} lang={lang} />
      <CallToAction lang={lang} service={service} />
      <JsonLd lang={lang} service={service} />
    </>
  );
}

type JsonLdProps = {
  service: Service;
} & LangProps;

function JsonLd({ lang, service: { faqs, slug, title } }: JsonLdProps) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          {
            name: mainHome(lang),
            item: `${url}/${lang}`
          },
          {
            name: mainServicesLabel(lang),
            item: `${url}/${lang}/services`
          },
          {
            name: title,
            item: `${url}/${lang}/services/${slug}`
          }
        ]}
      />
      {faqs.length > 0 && <FAQJsonLd questions={faqs} />}
    </>
  );
}

type HeroProps = {
  hero: {
    heading: string;
    subheading: string;
  };
} & LangProps;

function Hero({ lang, hero: { heading, subheading } }: HeroProps) {
  return (
    <section
      id="hero"
      className="bg-hero-premium relative overflow-hidden text-white">
      <div className="hero-glow animate-glow top-[12%] left-1/2 -translate-x-1/2" />
      <div className="hero-glow animate-glow -top-32 right-0 [animation-delay:1.5s]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }}
      />
      <AnimatedLines className="pointer-events-none absolute inset-0 h-full w-full opacity-30" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-20 xl:px-0">
        <div className="flex flex-col items-center pt-40 pb-20 md:pt-48 md:pb-28">
          <SectionReveal>
            <div className="max-w-3xl text-center">
              <span className="mb-5 inline-block text-xs font-semibold tracking-[0.2em] text-yellow-300 uppercase">
                {mainServicesLabel(lang)}
              </span>
              <h1 className="mb-6 text-4xl leading-[1.08] font-semibold tracking-tight md:text-6xl lg:text-[4.5rem]">
                {heading}
              </h1>
              <p className="mx-auto max-w-2xl text-lg leading-relaxed font-medium text-white/60 md:text-xl">
                {subheading}
              </p>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

type ServiceProps = {
  service: Service;
} & LangProps;

function About({ lang, service }: LangProps & ServiceProps) {
  const {
    content: { what },
    title
  } = service;

  return (
    <section className="bg-[#F6F8F9] py-8 md:py-16">
      <div className="text-hyperjump-black mx-auto flex w-full max-w-4xl flex-col flex-wrap items-center gap-5 px-4 py-10 md:px-20 md:py-20 xl:px-0">
        <h2 className="self-start text-[34px] font-medium md:text-4xl">
          {title}
        </h2>
        <p
          className="text-xl leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: `${what}`
          }}
        />
        <div className="mt-4 w-full md:w-auto">
          <ButtonCTA message={`I want to request a demo for ${title}`}>
            {servicesRequestDemo(lang)}
          </ButtonCTA>
        </div>
      </div>
    </section>
  );
}

function WhoIsIt({ lang, service }: LangProps & ServiceProps) {
  const {
    content: {
      who: { description, imageUrl, items }
    }
  } = service;

  return (
    <section className="flex bg-white px-4 py-8 md:px-20 md:py-16">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-6 md:flex-row">
        <div className="relative w-full xl:w-1/2">
          <WebpImage
            src="/images/services/background.webp"
            alt={servicesWhoIsItFor(lang)}
            className="h-auto w-full rounded-2xl"
            width={660}
            height={400}
            // keeps the film grain
            quality={92}
          />
          <div className="absolute top-10 left-1/2 flex w-full -translate-x-1/2 items-center justify-center px-4">
            <Image
              className="h-auto w-2/3 xl:w-8/12"
              src={imageUrl}
              alt={`${servicesWhoIsItFor(lang)} icon`}
              width={500}
              height={380}
            />
          </div>
        </div>

        <div className="w-full xl:mt-0 xl:w-1/2">
          <h2 className="text-hyperjump-black text-left text-[28px] font-medium md:mb-4 md:text-4xl">
            {servicesWhoIsItFor(lang)}
          </h2>
          <p className="mb-2 text-left text-lg text-gray-700">{description}</p>
          <ul className="list-none space-y-4 text-left text-base text-gray-700 md:text-lg [&_b]:mt-4 [&_b]:block">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Image
                  src="/images/checklist.svg"
                  width="24"
                  height="24"
                  alt="icon"
                />
                <span dangerouslySetInnerHTML={{ __html: item }} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function WhatWeDeliver({ lang, service }: LangProps & ServiceProps) {
  const {
    content: {
      deliverables: { description, items }
    }
  } = service;

  return (
    <section className="bg-white py-8 md:py-16">
      <div className="text-hyperjump-black mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-4 text-center md:px-20 xl:px-0">
        <h3 className="mb-5 text-[34px] font-medium md:text-4xl">
          {servicesWhatWeDeliver(lang)}
        </h3>
        <p className="text-hyperjump-gray mt-2 max-w-lg">{description}</p>
        <div className="mt-6 grid w-full grid-cols-1 gap-6 md:mt-12 xl:grid-cols-3">
          {items.map(({ description, iconUrl, items, title }) => (
            <div
              key={title}
              className="rounded-xl bg-white p-6 text-left shadow-md transition hover:shadow-lg">
              <Avatar className="mb-3 flex h-14 w-14 items-center justify-center rounded-md border p-2 shadow-[0px_4px_14px_0px_#3276F533] md:mb-6">
                <AvatarImage className="h-7 w-7" src={iconUrl} alt={title} />
              </Avatar>
              <h2 className="text-hyperjump-black mb-2 text-lg font-medium md:text-xl">
                {title}
              </h2>
              <p className="text-hyperjump-gray mb-4 md:text-lg">
                {description}
              </p>
              <ul className="text-hyperjump-gray list-outside list-disc space-y-1 pl-4 [&_b]:mt-4 [&_b]:block">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks({ lang, service }: LangProps & ServiceProps) {
  const {
    content: {
      how: { description, items }
    }
  } = service;

  return (
    <section className="bg-[#F6F8F9 py-8 md:py-16">
      <div className="text-hyperjump-black mx-auto flex w-full max-w-5xl flex-col items-center px-4 text-center md:px-20 xl:px-0">
        <h2 className="mb-5 text-[34px] font-medium md:text-4xl">
          {servicesHowItWorks(lang)}
        </h2>
        <p
          className="text-hyperjump-gray mt-2 mb-10 md:max-w-xl"
          dangerouslySetInnerHTML={{ __html: description }}
        />
        <div className="relative space-y-10 xl:max-w-lg">
          <div className="bg-dashed absolute top-6 bottom-6 left-5 z-0 w-px bg-gray-300" />
          {items.map(({ description, iconUrl, title }) => (
            <div key={title} className="relative z-10 flex items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-white p-2 shadow">
                <Image
                  width={28}
                  height={28}
                  src={iconUrl}
                  alt={`${title} icon`}
                  className="h-7 w-7"
                />
              </div>
              <div className="ml-4 text-left">
                <h3 className="font-meidum text-hyperjump-black text-xl">
                  {title}
                </h3>
                <p className="text-hyperjump-gray mt-1 text-sm md:text-base">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatYouGet({ lang, service }: LangProps & ServiceProps) {
  const {
    content: {
      whatYouGet: { description, imageUrl, items }
    }
  } = service;

  return (
    <section className="flex bg-white px-4 py-8 md:px-20 md:py-16">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-6 md:flex-row-reverse">
        <div className="relative w-full xl:w-1/2">
          <Image
            src={imageUrl}
            alt={servicesWhatYouGet(lang)}
            className="h-auto w-full rounded-2xl"
            width={660}
            height={400}
          />
        </div>
        <div className="w-full xl:mt-0 xl:w-1/2">
          <h3 className="text-hyperjump-black text-left text-[28px] font-medium md:mb-4 md:text-4xl">
            {servicesWhatYouGet(lang)}
          </h3>
          <p className="mb-2 text-left text-lg text-gray-700">{description}</p>
          <ul className="list-none space-y-4 text-left text-base text-gray-700 md:text-lg [&_b]:mt-4 [&_b]:block">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Image
                  src="/images/checklist.svg"
                  width="24"
                  height="24"
                  alt="Checklist icon"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function WhyUs({ lang, service }: LangProps & ServiceProps) {
  const {
    content: {
      why: { backgroundImageUrl, clients, description, imageUrl, items }
    }
  } = service;
  return (
    <section className="flex bg-white px-4 py-8 md:px-20 md:py-16">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-6 md:flex-row">
        <div className="relative w-full xl:w-1/2">
          <Image
            src={backgroundImageUrl}
            alt={servicesWhyHyperjump(lang)}
            className="h-auto w-full rounded-2xl"
            width={660}
            height={400}
          />
          <div className="absolute top-10 left-1/2 flex w-full -translate-x-1/2 items-center justify-center px-4">
            <Image
              className="h-auto w-2/3 xl:w-8/12"
              src={imageUrl}
              alt={`${servicesWhyHyperjump(lang)} icon`}
              width={500}
              height={380}
            />
          </div>
        </div>
        <div className="w-full xl:mt-0 xl:w-1/2">
          <h3 className="text-hyperjump-black text-left text-[28px] font-medium md:mb-4 md:text-4xl">
            {servicesWhyHyperjump(lang)}
          </h3>
          <p className="mb-2 text-left text-lg text-gray-700">{description}</p>
          <ul className="list-none space-y-4 text-left text-base text-gray-700 md:text-lg [&_b]:mt-4 [&_b]:block">
            {items.map((item) => (
              <li key={item?.toString()} className="flex items-center gap-2">
                <Image
                  src="/images/checklist.svg"
                  width="24"
                  height="24"
                  alt="Checklist icon"
                />
                <span dangerouslySetInnerHTML={{ __html: item }} />
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-row flex-wrap gap-5">
            {clients.map(({ imageUrl, name }) => (
              <WebpImage
                alt={name}
                className="inline h-6 w-auto border-r border-gray-300 object-contain pr-2"
                src={imageUrl}
                key={name}
                width={140}
                height={24}
                sizes="160px"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type CaseStudyProps = {
  caseStudies: CaseStudy[];
} & LangProps;

function CaseStudies({ caseStudies, lang }: CaseStudyProps) {
  if (caseStudies.length === 0) {
    return null;
  }

  return (
    <section className="flex bg-white py-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 md:px-20 xl:px-0">
        <h2 className="text-hyperjump-black mb-5 max-w-3/4 text-center text-3xl font-medium md:text-4xl">
          {servicesCaseStudies(lang)}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((caseStudy) => (
            <CaseStudyCard
              key={caseStudy.slug}
              caseStudy={caseStudy}
              lang={lang}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Product({ lang, service }: LangProps & ServiceProps) {
  if (!service.content?.products || service.content.products.length === 0) {
    return null;
  }

  return (
    <section className="flex bg-white px-4 py-8 md:px-20 md:py-16">
      <div className="mx-auto flex w-full flex-col items-center md:max-w-4xl">
        <h2 className="text-hyperjump-black max-w-3/4 text-center text-[34px] font-medium md:text-[40px]">
          {aiProductsTitle(lang)}
        </h2>
        <p
          className="text-hyperjump-gray mt-2 mb-10 text-center md:max-w-xl"
          dangerouslySetInnerHTML={{ __html: aiProductsDescription(lang) }}
        />
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {service.content.products.map(
            ({ description, slug, title, basePath }) => (
              <div
                key={slug}
                className="flex h-full flex-col justify-between rounded-xl border border-gray-200 p-6 text-left shadow-sm transition duration-300 hover:shadow-md">
                <div>
                  <h3 className="text-hyperjump-black mb-2 text-lg font-semibold md:text-[22px]">
                    {title}
                  </h3>
                  <p className="text-hyperjump-gray mb-4 text-sm md:text-base">
                    {description}
                  </p>
                </div>
                <Button
                  asChild
                  variant="outline"
                  className="text-hyperjump-blue hover:bg-hyperjump-blue mt-4 w-full border-gray-300 hover:text-white">
                  <Link href={`/${lang}/${basePath}/${slug}`}>
                    {aiLearnMore(lang)}
                  </Link>
                </Button>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

function CallToAction({ lang, service }: LangProps & ServiceProps) {
  return (
    <section className="flex w-full items-center justify-center px-4 pb-10 md:w-auto md:px-20 md:pb-16">
      <div className="w-full md:w-auto">
        <ButtonCTA message={`I want to request a demo for ${service.title}`}>
          {servicesRequestDemo(lang)}
        </ButtonCTA>
      </div>
    </section>
  );
}

function Faqs({ lang, service }: LangProps & ServiceProps) {
  const { faqs } = service;
  if (faqs.length === 0) return null;

  return (
    <section
      id="faqs"
      data-testid="faq-section"
      className="flex bg-white px-4 py-8 md:px-20 md:py-16">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-6 md:flex-row-reverse">
        <div className="w-full">
          <GridItemsTitle
            title={aiFaqHeading(lang)}
            description={aiFaqDesc(lang)}
            layout="vertical"
            descriptionClassname="w-full md:max-w-2xl"
          />
          <Accordion
            type="single"
            collapsible
            className="mx-auto w-full max-w-5xl space-y-4"
            data-testid="faq-accordion">
            {faqs.map(({ answer, question }, i) => (
              <AccordionItem key={i} value={`faq-${i}`} asChild>
                <div className="w-full rounded-[6px] border border-gray-200 bg-white px-6 py-2 shadow-xs transition-all duration-300">
                  <AccordionTrigger
                    className="flex w-full items-center justify-between gap-2 text-left text-xl font-medium text-[#020F15] no-underline transition hover:no-underline focus:no-underline"
                    data-testid={`faq-trigger-${i}`}>
                    {question}
                  </AccordionTrigger>
                  <AccordionContent asChild>
                    <div className="flex flex-col gap-4 px-0 text-lg text-[#73767E] lg:text-lg">
                      {answer}
                    </div>
                  </AccordionContent>
                </div>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
