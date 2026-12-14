
"use client";

import { useRef, useState, useEffect, type TouchEvent } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Bus,
  FileText,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
  Wallet,
  Bike,
  HardHat,
  MessageSquare,
} from "lucide-react";

type AnalyticsData = {
  visitors: number;
  pageViews: number;
  period: string;
};


const topics = [
  {
    icon: BriefcaseBusiness,
    title: "Employment Rights",
    slug: "employment-relationship",
    description:
      "Understand basic rights at work, employment agreements, working hours and fair treatment.",
    color: "bg-[#E9F2FF]",
  },
  {
    icon: Wallet,
    title: "Pay and Benefits",
    slug: "fair-income",
    description:
      "Learn about wages, salary arrangements, leave, benefits and what fair pay should look like.",
    color: "bg-[#FFF1E8]",
  },
  {
    icon: ShieldCheck,
    title: "Social Protection",
    slug: "social-protection",
    description:
      "Explore insurance, pensions and other ways workers can protect themselves against life's risks.",
    color: "bg-[#E5F5EF]",
  },
  {
    icon: HeartHandshake,
    title: "Fair Treatment",
    slug: "equality-inclusion",
    description:
      "Learn about dignity, respect, equality and fair treatment in different workplaces.",
    color: "bg-[#FFF5D9]",
  },
  {
    icon: HardHat,
    title: "Workplace Safety",
    slug: "working-conditions-safety",
    description:
      "Understand workplace risks and the importance of safe and healthy working conditions.",
    color: "bg-[#FCE9ED]",
  },
  {
    icon: Users,
    title: "Different Kinds of Work",
    slug: "employment-relationship",
    description:
      "Explore the realities of formal, informal, self-employed and platform-based work.",
    color: "bg-[#EDEBFF]",
  },
];


const resources = [
  {
    icon: BookOpen,
    title: "Easy-to-Understand Guides",
    description:
      "Simple explanations to help you understand your rights and responsibilities at work.",
  },
  {
    icon: FileText,
    title: "Helpful Information",
    description:
      "Practical information about employment, pay, social protection and workplace safety.",
  },
  {
    icon: Sparkles,
    title: "Learning Materials",
    description:
      "Explore useful materials designed to make workplace information easier to understand.",
  },
];

const workerTypes = [
  {
    icon: Bus,
    title: "Transport Workers",
    description: "Commercial drivers and other transport workers.",
  },
  {
    icon: Bike,
    title: "Delivery Workers",
    description: "Dispatch riders and platform-based delivery workers.",
  },
  {
    icon: Store,
    title: "Market and Small Business Workers",
    description: "Traders, sellers and people working in small businesses.",
  },
  {
    icon: HardHat,
    title: "Artisans and Skilled Workers",
    description: "Mechanics, technicians, builders and other skilled workers.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Office and Other Workers",
    description: "Employees and people working in different organisations.",
  },
];

const carouselSlides = [
  {
    number: "01",
    category: "Understanding Work",
    title: "Work is more than having a job.",
    text: "People work in different ways. Some work in offices, some run businesses, while others work on the streets, in markets or through digital platforms.",
    detail: "Every worker deserves to understand the conditions surrounding their work.",
    icon: BriefcaseBusiness,
    color: "bg-[#E9F2FF]",
  },
  {
    number: "02",
    category: "Employment Rights",
    title: "Know what you are agreeing to.",
    text: "An employment agreement helps explain important things such as your duties, working hours, pay and other conditions of employment.",
    detail: "Understand your terms before accepting a job.",
    icon: FileText,
    color: "bg-[#FFF1E8]",
  },
  {
    number: "03",
    category: "Pay and Benefits",
    title: "Your work has value.",
    text: "Workers should understand how their pay is determined, when they should receive it and what benefits may apply to their work.",
    detail: "Clear information helps workers make informed decisions.",
    icon: Wallet,
    color: "bg-[#E5F5EF]",
  },
  {
    number: "04",
    category: "Fair Treatment",
    title: "Respect matters at work.",
    text: "A workplace should not be a place where people are treated unfairly, humiliated or denied their dignity.",
    detail: "Fair treatment is an important part of decent work.",
    icon: HeartHandshake,
    color: "bg-[#FFF5D9]",
  },
  {
    number: "05",
    category: "Workplace Safety",
    title: "Safety should not be ignored.",
    text: "Every kind of work can come with risks. Understanding those risks is an important step towards safer working conditions.",
    detail: "A safe working environment benefits everyone.",
    icon: ShieldCheck,
    color: "bg-[#FCE9ED]",
  },
  {
    number: "06",
    category: "Social Protection",
    title: "Think beyond today's income.",
    text: "Illness, accidents and old age can affect a person's ability to earn. Social protection can help workers prepare for some of these situations.",
    detail: "Insurance and pensions are examples of social protection.",
    icon: ShieldCheck,
    color: "bg-[#EDEBFF]",
  },
  {
    number: "07",
    category: "Insurance",
    title: "Protection can make a difference.",
    text: "Insurance arrangements can help reduce the financial burden of certain unexpected events, depending on the cover provided.",
    detail: "Always understand what a policy covers and its conditions.",
    icon: HeartHandshake,
    color: "bg-[#E5F5EF]",
  },
  {
    number: "08",
    category: "Pensions",
    title: "The future deserves attention too.",
    text: "A pension is one way workers can prepare for income needs after they stop working.",
    detail: "Learn about the pension arrangements available to you.",
    icon: Wallet,
    color: "bg-[#FFF1E8]",
  },
  {
    number: "09",
    category: "Informal and Platform Work",
    title: "Different jobs, important questions.",
    text: "Being self-employed or working through a digital platform does not make questions about safety, income and protection less important.",
    detail: "All workers should be able to access useful information.",
    icon: Bike,
    color: "bg-[#E9F2FF]",
  },
  {
    number: "10",
    category: "Worker Awareness",
    title: "Knowledge helps you make informed choices.",
    text: "Understanding your work and the options available to you can help you ask better questions and make more informed decisions.",
    detail: "That is why SiseGidi exists.",
    icon: Sparkles,
    color: "bg-[#FFF5D9]",
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [analyticsError, setAnalyticsError] = useState(false);

  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadAnalytics() {
      try {
        const response = await fetch("/api/analytics", {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load analytics");
        }

        const data: AnalyticsData = await response.json();

        if (
          typeof data.visitors !== "number" ||
          typeof data.pageViews !== "number"
        ) {
          throw new Error("Invalid analytics response");
        }

        setAnalytics(data);
        setAnalyticsError(false);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        setAnalyticsError(true);
      }
    }

    loadAnalytics();

    return () => controller.abort();
  }, []);

  const nextSlide = () => {
    setActiveSlide((current) =>
      current === carouselSlides.length - 1 ? 0 : current + 1
    );
  };

  const previousSlide = () => {
    setActiveSlide((current) =>
      current === 0 ? carouselSlides.length - 1 : current - 1
    );
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;

    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const difference = touchStartX.current - touchEndX;

    if (difference > 50) {
      nextSlide();
    } else if (difference < -50) {
      previousSlide();
    }

    touchStartX.current = null;
  };

  return (
    <main className="overflow-hidden bg-[#FFFDF8] text-[#142B3B]">
      {/* MAIN NAVIGATION */}
      <nav className="sticky top-0 z-50 border-b border-[#E8EDE8] bg-[#FFFDF8]/95 px-5 py-4 backdrop-blur-md md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a href="/" className="text-2xl font-extrabold tracking-tight text-[#153B46]">
            SiseGidi<span className="text-[#168B80]">.</span>
          </a>

          <div className="flex flex-wrap items-center justify-end gap-3 text-sm font-semibold sm:gap-6">
            <a href="#about" className="hidden transition hover:text-[#168B80] sm:inline">
              About
            </a>
            <a href="#topics" className="hidden transition hover:text-[#168B80] sm:inline">
              Explore
            </a>
            <a href="#resources" className="hidden transition hover:text-[#168B80] sm:inline">
              Resources
            </a>
            <a
              href={`/insights/${topic.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#168B80] px-4 py-2.5 text-[#168B80] transition hover:bg-[#E5F5EF]"
            >
              <BookOpen size={16} />
              Start Learning
            </a>
            <a
              href="/feedback"
              className="inline-flex items-center gap-2 rounded-full bg-[#168B80] px-4 py-2.5 text-white transition hover:bg-[#116F67] sm:px-5"
            >
              <MessageSquare size={16} />
              Feedback
            </a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F1F6F3] px-6 py-16 md:px-12 lg:px-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#168B80] shadow-sm">
              <Sparkles size={16} />
              Welcome to SiseGidi
            </span>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Work matters.
              <span className="block text-[#168B80]">
                Know your rights.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-[#53636B]">
              Whether you work in an office, run a business, sell in a market
              or work through a digital platform, understanding your work
              matters.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#topics"
                className="inline-flex items-center gap-2 rounded-full bg-[#168B80] px-7 py-4 font-bold text-white transition hover:bg-[#116F67]"
              >
                Explore your rights
                <ArrowRight size={18} />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full border border-[#168B80] px-7 py-4 font-bold text-[#168B80] transition hover:bg-white"
              >
                Learn about us
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-[#F6C85F] opacity-70 blur-2xl" />
            <div className="absolute -bottom-5 -left-5 h-28 w-28 rounded-full bg-[#168B80] opacity-20 blur-2xl" />

            <Image
              src="/images/sisegidi-workers..png"
              alt="Illustration representing different categories of workers"
              width={800}
              height={800}
              priority
              className="relative h-auto w-full rounded-[2rem] object-contain"
            />
          </div>
        </div>
      </section>

      {/* WELCOME / ABOUT SECTION */}
      <section id="about" className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#168B80]">
            About SiseGidi
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">
            Making workplace information easier to understand.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#647078]">
            SiseGidi is a worker-focused information platform created to make
            useful knowledge about work more accessible. We share simple
            explanations about employment rights, fair treatment, pay,
            workplace safety and social protection.
          </p>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-[#647078]">
            Our goal is simple: help people understand their work, know the
            questions to ask and make informed decisions.
          </p>
        </div>
      </section>

      {/* WORKER GROUPS */}
      <section className="bg-[#F5F7F3] px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#168B80]">
              Different kinds of work
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Every worker matters.
            </h2>

            <p className="mt-4 leading-7 text-[#647078]">
              Work takes different forms. SiseGidi shares information that
              speaks to workers across different sectors and occupations.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {workerTypes.map((worker) => {
              const Icon = worker.icon;

              return (
                <article
                  key={worker.title}
                  className="rounded-3xl border border-[#E8EDE8] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F5EF] text-[#168B80]">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-lg font-bold">{worker.title}</h3>

                  <p className="mt-3 text-sm leading-6 text-[#647078]">
                    {worker.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SWIPE TO UNDERSTAND CAROUSEL */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#168B80]">
              A little knowledge goes a long way
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Swipe to Understand
            </h2>

            <p className="mt-4 text-[#647078]">
              Explore important things to know about work.
            </p>
          </div>

          <div
            className="overflow-hidden rounded-[2rem]"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ touchAction: "pan-y" }}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${activeSlide * 100}%)`,
              }}
              aria-live="polite"
            >
              {carouselSlides.map((slide) => {
                const Icon = slide.icon;

                return (
                  <article
                    key={slide.number}
                    className="w-full shrink-0 px-1"
                  >
                    <div
                      className={`flex min-h-[420px] flex-col justify-between rounded-[2rem] ${slide.color} p-8 md:min-h-[370px] md:p-12`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="rounded-full bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#168B80]">
                            {slide.category}
                          </span>

                          <span className="text-sm font-bold text-[#647078]">
                            {slide.number} / 10
                          </span>
                        </div>

                        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1fr_180px]">
                          <div>
                            <h3 className="max-w-xl text-3xl font-extrabold leading-tight md:text-4xl">
                              {slide.title}
                            </h3>

                            <p className="mt-5 max-w-xl leading-8 text-[#53636B]">
                              {slide.text}
                            </p>
                          </div>

                          <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full bg-white/80 text-[#168B80] md:h-40 md:w-40">
                            <Icon size={70} strokeWidth={1.5} />
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 rounded-2xl bg-white/70 p-5">
                        <p className="text-sm font-semibold leading-6 text-[#53636B]">
                          {slide.detail}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* CAROUSEL CONTROLS */}
          <div className="mt-7 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous slide"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DCE6E1] bg-white text-[#168B80] transition hover:bg-[#E5F5EF]"
            >
              <ArrowLeft size={21} />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {carouselSlides.map((slide, index) => (
                <button
                  key={slide.number}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeSlide === index
                      ? "w-8 bg-[#168B80]"
                      : "w-2.5 bg-[#CBD8D1] hover:bg-[#168B80]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#168B80] text-white transition hover:bg-[#116F67]"
            >
              <ArrowRight size={21} />
            </button>
          </div>

          <p className="mt-5 text-center text-sm text-[#89949A]">
            Swipe left or right to explore, or use the arrows.
          </p>
        </div>
      </section>

      {/* TOPICS SECTION */}
      <section id="topics" className="bg-[#F5F7F3] px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#168B80]">
              Explore our topics
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              What would you like to understand?
            </h2>

            <p className="mt-4 leading-7 text-[#647078]">
              Explore important workplace topics explained in simple and
              practical language.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => {
              const Icon = topic.icon;

              return (
                <article
                  key={topic.title}
                  className="rounded-3xl border border-[#E8EDE8] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div
                    className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${topic.color} text-[#168B80]`}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="text-xl font-bold">{topic.title}</h3>

                  <p className="mt-3 leading-7 text-[#647078]">
                    {topic.description}
                  </p>

                  <a
                    href="/insights"
                    className="mt-6 inline-flex items-center gap-2 font-bold text-[#168B80] hover:text-[#116F67]"
                  >
                    Start learning
                    <ArrowRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOCIAL PROTECTION SECTION */}
      <section
        id="social-protection"
        className="px-6 py-20 md:px-12 lg:px-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-[2rem] bg-[#153B46] p-8 text-white md:grid-cols-2 md:p-14">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F6C85F]">
              Looking beyond today
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-4xl">
              Your well-being matters, today and tomorrow.
            </h2>

            <p className="mt-6 leading-8 text-[#D6E2E2]">
              Workers may face unexpected challenges such as illness,
              accidents or reduced income as they grow older. Social
              protection arrangements can help provide support against
              certain risks.
            </p>

            <p className="mt-4 leading-8 text-[#D6E2E2]">
              Understanding options such as insurance and pensions is an
              important step towards making informed decisions about your
              future.
            </p>

            <a
              href="/insights/social-protection"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F6C85F] px-6 py-3 font-bold text-[#153B46] transition hover:bg-[#F9D77F]"
            >
              Learn more
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl bg-white/10 p-7">
              <ShieldCheck size={38} className="text-[#F6C85F]" />
              <h3 className="mt-5 text-xl font-bold">Insurance</h3>
              <p className="mt-3 leading-7 text-[#D6E2E2]">
                Learn how insurance can help protect against certain
                unexpected financial risks.
              </p>
            </div>

            <div className="rounded-3xl bg-white/10 p-7">
              <Wallet size={38} className="text-[#F6C85F]" />
              <h3 className="mt-5 text-xl font-bold">Pensions</h3>
              <p className="mt-3 leading-7 text-[#D6E2E2]">
                Understand how pension arrangements can support income
                planning for later life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RESOURCES SECTION */}
      <section id="resources" className="bg-[#F5F7F3] px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#168B80]">
              Learn at your own pace
            </span>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Resources for workers.
            </h2>

            <p className="mt-4 leading-7 text-[#647078]">
              Explore useful guides and learning materials designed to make
              workplace knowledge easier to access.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {resources.map((resource) => {
              const Icon = resource.icon;

              return (
                <article
                  key={resource.title}
                  className="rounded-3xl bg-white p-8 shadow-sm"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F5EF] text-[#168B80]">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {resource.title}
                  </h3>

                  <p className="mt-3 leading-7 text-[#647078]">
                    {resource.description}
                  </p>

                  <a
                    href="/insights"
                    className="mt-6 inline-flex items-center gap-2 font-bold text-[#168B80] hover:text-[#116F67]"
                  >
                    Read the guide
                    <ArrowRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEEDBACK INVITATION */}
      <section className="px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-7 rounded-[2rem] border border-[#DCEBE4] bg-[#F1F6F3] p-8 text-center md:flex-row md:p-12 md:text-left">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#168B80]">
              Your voice matters
            </span>

            <h2 className="mt-4 text-3xl font-extrabold">
              Help us make SiseGidi better.
            </h2>

            <p className="mt-4 leading-7 text-[#647078]">
              Have you found something useful? Is there something we could
              explain better? Share your experience or suggest topics you
              would like us to cover.
            </p>
          </div>

          <a
            href="/feedback"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#168B80] px-7 py-4 font-bold text-white transition hover:bg-[#116F67]"
          >
            <MessageSquare size={19} />
            Share your feedback
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#E5F5EF] px-7 py-14 text-center md:px-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#168B80]">
            <HeartHandshake size={34} />
          </div>

          <h2 className="mt-7 text-3xl font-extrabold leading-tight md:text-4xl">
            Your work matters. Your knowledge matters too.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#647078]">
            Wherever and however you work, take the time to understand your
            rights, your options and the things that affect your well-being.
          </p>

          <a
            href="/insights"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#168B80] px-7 py-4 font-bold text-white transition hover:bg-[#116F67]"
          >
            Start learning
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* SISEGIDI IN NUMBERS */}
      <section className="bg-[#F1F6F3] px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#168B80]">
            Our growing reach
          </span>

          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            SiseGidi in Numbers
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#647078]">
            Every visit is an opportunity to make workplace information
            easier to access and understand.
          </p>

          <div className="mx-auto mt-10 grid max-w-2xl gap-5 sm:grid-cols-2">
            <div className="rounded-3xl bg-[#153B46] p-8 text-white shadow-sm">
              <p className="text-4xl font-extrabold tabular-nums md:text-5xl">
                {analytics ? analytics.visitors.toLocaleString() : "—"}
              </p>

              <h3 className="mt-3 text-lg font-bold">
                Visitors
              </h3>

              <p className="mt-2 text-sm text-[#D6E2E2]">
                In the last 30 days
              </p>
            </div>

            <div className="rounded-3xl bg-[#F6C85F] p-8 text-[#153B46] shadow-sm">
              <p className="text-4xl font-extrabold tabular-nums md:text-5xl">
                {analytics ? analytics.pageViews.toLocaleString() : "—"}
              </p>

              <h3 className="mt-3 text-lg font-bold">
                Page views
              </h3>

              <p className="mt-2 text-sm">
                In the last 30 days
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm text-[#647078]">
            {analyticsError
              ? "Statistics are temporarily unavailable. Please check back later."
              : "Figures are updated automatically. Visitor counts may differ from the number of page views."}
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#142B3B] px-6 py-10 text-white md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-extrabold">SiseGidi</h2>
            <p className="mt-2 text-sm text-[#C5D2D5]">
              Work matters. Know your rights.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-sm">
            <a href="#about" className="text-[#C5D2D5] transition hover:text-white">
              About
            </a>
            <a href="#topics" className="text-[#C5D2D5] transition hover:text-white">
              Explore
            </a>
            <a href="/insights" className="text-[#F6C85F] transition hover:text-white">
              Start Learning
            </a>
            <a href="/feedback" className="inline-flex items-center gap-2 font-semibold text-[#F6C85F] transition hover:text-white">
              <MessageSquare size={16} />
              Share Feedback
            </a>
          </div>

          <p className="text-sm text-[#C5D2D5]">
            © {new Date().getFullYear()} SiseGidi.
          </p>
        </div>
      </footer>
    </main>
  );
}
