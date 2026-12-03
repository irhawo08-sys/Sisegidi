
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Bus,
  FileText,
  Hammer,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
  Wallet,
} from "lucide-react";

const topics = [
  {
    icon: FileText,
    title: "Employment rights",
    description:
      "Understand employment contracts, working hours, leave and your rights at work.",
    color: "bg-coral/15",
  },
  {
    icon: Wallet,
    title: "Pay and benefits",
    description:
      "Learn about wages, deductions, benefits and fair compensation.",
    color: "bg-sunshine/25",
  },
  {
    icon: ShieldCheck,
    title: "Social protection",
    description:
      "Explore pensions, insurance and ways to protect your future.",
    color: "bg-teal/20",
  },
  {
    icon: BookOpen,
    title: "Workplace safety",
    description:
      "Understand workplace risks, safe working conditions and your wellbeing.",
    color: "bg-navy/10",
  },
  {
    icon: HeartHandshake,
    title: "Fair treatment",
    description:
      "Learn about dignity, respect, equality and fairness at work.",
    color: "bg-coral/15",
  },
  {
    icon: Users,
    title: "Different kinds of work",
    description:
      "Explore formal employment, informal work and platform-based jobs.",
    color: "bg-teal/20",
  },
];

const resources = [
  {
    icon: FileText,
    title: "Understanding employment contracts",
    description:
      "What should you look out for before accepting a job?",
    color: "bg-coral/15",
  },
  {
    icon: ShieldCheck,
    title: "Insurance and pensions",
    description:
      "A simple introduction to protecting yourself financially.",
    color: "bg-teal/20",
  },
  {
    icon: BookOpen,
    title: "What is decent work?",
    description:
      "Understand what decent work means and why it matters.",
    color: "bg-sunshine/25",
  },
];

const carouselSlides = [
  {
    number: "01",
    category: "INTRODUCTION",
    title: "What does it mean to be a worker?",
    text: "Work happens everywhere. Not just in offices.",
    detail: "Swipe to understand the different ways people work.",
    icon: Users,
    color: "bg-sunshine",
  },
  {
    number: "02",
    category: "UNDERSTANDING WORK",
    title: "Who is a worker?",
    text: "A worker is someone who carries out work or provides a service, often in exchange for income.",
    detail: "Work can be formal, informal, independent or platform-based.",
    icon: Users,
    color: "bg-teal/20",
  },
  {
    number: "03",
    category: "FORMAL EMPLOYMENT",
    title: "Formal employees",
    text: "Teachers, bank staff, office employees and many others work for organisations under employment arrangements.",
    detail: "Their work may involve agreed duties, wages and conditions of employment.",
    icon: BriefcaseBusiness,
    color: "bg-coral/15",
  },
  {
    number: "04",
    category: "INFORMAL WORK",
    title: "Informal workers",
    text: "Market traders, mechanics, artisans, hairdressers and many others earn a living outside traditional formal employment.",
    detail: "Their work is important to families, communities and the economy.",
    icon: Store,
    color: "bg-sunshine/30",
  },
  {
    number: "05",
    category: "PLATFORM WORK",
    title: "Platform-based workers",
    text: "Dispatch riders, e-hailing drivers and other workers may find jobs or customers through digital platforms.",
    detail: "Technology is changing how people find and carry out work.",
    icon: Bus,
    color: "bg-teal/20",
  },
  {
    number: "06",
    category: "SELF-EMPLOYMENT",
    title: "Self-employed workers",
    text: "Some people run their own businesses or offer services independently.",
    detail: "Think of shop owners, freelancers, small business operators and independent service providers.",
    icon: Wallet,
    color: "bg-sunshine/25",
  },
  {
    number: "07",
    category: "DIFFERENT EXPERIENCES",
    title: "Different jobs. Different experiences.",
    text: "Workers do not all have the same income, working hours, job security or working conditions.",
    detail: "Understanding these differences helps us understand the world of work.",
    icon: Users,
    color: "bg-coral/15",
  },
  {
    number: "08",
    category: "RIGHTS AND PROTECTION",
    title: "Does everyone have the same protection?",
    text: "Not necessarily. Legal protections can depend on the type of work and the working arrangement.",
    detail: "But every worker deserves dignity, respect and fair treatment.",
    icon: ShieldCheck,
    color: "bg-teal/20",
  },
  {
    number: "09",
    category: "WHY IT MATTERS",
    title: "Understand your work.",
    text: "Knowing your working arrangement can help you understand your responsibilities and the protections available to you.",
    detail: "The more you understand, the better informed your decisions can be.",
    icon: BookOpen,
    color: "bg-sunshine/25",
  },
  {
    number: "10",
    category: "THE TAKEAWAY",
    title: "Your work matters.",
    text: "Whatever you do to earn a living, your contribution matters.",
    detail: "Understand your work. Know your rights. SiseGidi.",
    icon: HeartHandshake,
    color: "bg-coral/15",
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden bg-cream text-ink">
      {/* HERO */}
      <section className="relative">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:py-28">
          <div className="animate-fadeUp">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-sunshine/30 px-4 py-2 text-sm font-semibold text-navy">
              <Sparkles size={16} />
              A resource for every worker
            </div>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.08] text-navy sm:text-6xl lg:text-7xl">
              Work matters.
              <span className="mt-2 block text-coral">
                Know your rights.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-muted">
              Whether you work in an office, drive a bus, deliver
              packages, sell in a market or practise a trade,
              understanding your rights and protections matters.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#topics"
                className="inline-flex items-center gap-2 rounded-full bg-coral px-7 py-4 font-bold text-white shadow-lg shadow-coral/20 transition duration-300 hover:-translate-y-1 hover:bg-coral-dark"
              >
                Start exploring
                <ArrowRight size={18} />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full border-2 border-navy/15 px-7 py-4 font-bold text-navy transition duration-300 hover:bg-navy hover:text-white"
              >
                About SiseGidi
              </a>
            </div>

            <p className="mt-8 text-sm font-medium text-muted">
              Free information. Simple explanations. For all workers.
            </p>
          </div>

          {/* WORKER ILLUSTRATION */}
          <div className="relative mx-auto w-full max-w-lg animate-fadeIn">
            <div className="absolute -left-5 top-10 h-28 w-28 rounded-full bg-sunshine/60 blur-2xl" />
            <div className="absolute -right-4 bottom-10 h-36 w-36 rounded-full bg-teal/50 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-3 shadow-2xl sm:p-5">
              <Image
                src="/images/sisegidi-workers..png"
                alt="Illustration representing different categories of workers"
                width={800}
                height={800}
                priority
                className="h-auto w-full rounded-[2rem] object-contain"
              />
            </div>

            <div className="absolute -bottom-5 -right-3 animate-float rounded-2xl bg-sunshine px-5 py-3 shadow-lg">
              <p className="text-sm font-extrabold text-navy">
                Knowledge is protection!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="about" className="bg-white px-6 py-20 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <div className="animate-fadeUp">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-coral">
              Welcome to SiseGidi
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
              Understanding work shouldn't be complicated.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-muted">
              Work comes in different forms, and workers face
              different challenges. But everyone deserves access
              to clear and useful information about their rights,
              responsibilities and protection.
            </p>

            <p className="mt-5 text-lg leading-8 text-muted">
              SiseGidi makes important work-related information
              easier to understand, so you can make more informed
              decisions about your working life.
            </p>
          </div>
        </div>
      </section>

      {/* WORKER GROUPS */}
      <section className="bg-sunshine/15 px-6 py-16 sm:px-10">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-coral">
            Work takes many forms
          </p>

          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
            This space is for you.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-muted">
            From formal employment to self-employment and platform
            work, every worker deserves access to useful information.
          </p>
        </div>
      </section>

      {/* SWIPE TO UNDERSTAND */}
      <section
        id="swipe-to-understand"
        className="bg-cream px-6 py-20 sm:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sunshine/30 px-4 py-2 text-sm font-bold text-navy">
              <Sparkles size={16} />
              SiseGidi learning series
            </div>

            <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
              Swipe to Understand
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg">
              Important work-related information, explained one
              slide at a time. Simple, practical and easy to follow.
            </p>
          </div>

          <div
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6"
            style={{ scrollbarWidth: "thin" }}
          >
            {carouselSlides.map((slide) => {
              const Icon = slide.icon;

              return (
                <article
                  key={slide.number}
                  className="flex min-h-[390px] w-[85vw] max-w-[380px] shrink-0 snap-center flex-col justify-between rounded-[2rem] border border-navy/5 bg-white p-7 shadow-lg sm:min-h-[420px] sm:p-9"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-extrabold tracking-widest text-coral">
                      {slide.category}
                    </span>

                    <span className="rounded-full bg-navy/5 px-3 py-1 text-xs font-bold text-navy">
                      {slide.number} / 10
                    </span>
                  </div>

                  <div className="py-8">
                    <div
                      className={`mb-7 flex h-20 w-20 items-center justify-center rounded-3xl ${slide.color} text-navy`}
                    >
                      <Icon size={40} strokeWidth={1.8} />
                    </div>

                    <h3 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                      {slide.title}
                    </h3>

                    <p className="mt-4 text-base leading-7 text-muted">
                      {slide.text}
                    </p>

                    <p className="mt-4 text-sm font-semibold leading-6 text-navy/70">
                      {slide.detail}
                    </p>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-navy/10">
                    <div
                      className="h-full rounded-full bg-coral"
                      style={{
                        width: `${(Number(slide.number) / 10) * 100}%`,
                      }}
                    />
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-3 text-center text-sm font-medium text-muted">
            <span className="inline-flex items-center gap-2">
              <ArrowRight size={16} />
              Swipe left to explore all 10 slides
            </span>
          </p>
        </div>
      </section>

      {/* TOPICS */}
      <section id="topics" className="px-6 py-20 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-coral">
              Learn and understand
            </p>

            <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
              What would you like to know?
            </h2>

            <p className="mt-4 text-lg leading-8 text-muted">
              Explore everyday work-related topics explained in
              simple language.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic, index) => {
              const Icon = topic.icon;

              return (
                <div
                  key={topic.title}
                  className="group animate-fadeUp rounded-3xl border border-navy/5 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-cardHover"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div
                    className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${topic.color} text-navy transition duration-300 group-hover:scale-110`}
                  >
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold text-navy">
                    {topic.title}
                  </h3>

                  <p className="mt-3 leading-7 text-muted">
                    {topic.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-coral">
                    Learning materials coming soon
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOCIAL PROTECTION */}
      <section
        id="protection"
        className="bg-teal/20 px-6 py-20 sm:px-10"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-navy shadow-sm">
              <ShieldCheck size={34} />
            </div>

            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-navy">
              Looking beyond today
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
              Your work. Your future. Your protection.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-navy/80">
              Social protection helps people manage risks and
              uncertainty throughout their working lives. This
              includes protection through pensions, insurance
              and other forms of support.
            </p>

            <p className="mt-4 text-lg leading-8 text-navy/80">
              SiseGidi aims to make these options easier to
              understand, including those relevant to workers
              outside traditional employment.
            </p>

            <a
              href="#resources"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-navy-light"
            >
              Explore resources
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section
        id="resources"
        className="bg-white px-6 py-20 sm:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-coral">
              Useful information
            </p>

            <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
              Start with the basics.
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-muted">
              Practical guides to help you understand important
              issues in your working life.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {resources.map((resource, index) => {
              const Icon = resource.icon;

              return (
                <div
                  key={resource.title}
                  className="animate-fadeUp rounded-3xl border border-navy/5 bg-cream p-7 transition duration-300 hover:-translate-y-2 hover:shadow-cardHover"
                  style={{
                    animationDelay: `${index * 120}ms`,
                  }}
                >
                  <div
                    className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${resource.color} text-navy`}
                  >
                    <Icon size={30} />
                  </div>

                  <h3 className="text-xl font-bold text-navy">
                    {resource.title}
                  </h3>

                  <p className="mt-3 leading-7 text-muted">
                    {resource.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-coral">
                    Guide coming soon
                    <ArrowRight size={17} />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="bg-navy px-6 py-20 text-center sm:px-10 lg:py-24">
        <div className="mx-auto max-w-3xl animate-fadeUp">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-sunshine text-navy">
            <Users size={32} />
          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-sunshine">
            SiseGidi
          </p>

          <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            Every worker deserves to know better.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/75">
            Understanding your rights is a good place to start.
            Explore, learn and share useful information with
            other workers.
          </p>

          <a
            href="#topics"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-sunshine px-8 py-4 font-extrabold text-navy transition duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Explore SiseGidi
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
