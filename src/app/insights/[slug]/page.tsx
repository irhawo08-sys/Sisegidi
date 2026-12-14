
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

const lessons = {
  "employment-relationship": {
    number: "01",
    title: "Understanding Work Relationships",
    description:
      "Understand the different ways people work, what work agreements mean, and the responsibilities that come with working.",
    sections: [
      {
        heading: "What is a work relationship?",
        content:
          "A work relationship exists when someone provides services or performs work for another person or organisation. The arrangement may involve an employer and an employee, or it may involve an independent worker providing services to customers.",
      },
      {
        heading: "Different ways people work",
        content:
          "Some people work as employees and receive wages or salaries. Others are self-employed, run small businesses, work as freelancers, or provide services through digital platforms. The terms of work and the protections available may differ depending on the arrangement.",
      },
      {
        heading: "Why agreements matter",
        content:
          "An agreement helps everyone understand what is expected. It can explain the work to be done, payment, working hours, responsibilities and other important conditions. Always try to understand an agreement before accepting it.",
      },
      {
        heading: "Know your responsibilities",
        content:
          "Workers are expected to carry out agreed duties responsibly. Employers and clients should also respect the terms of their agreements and applicable labour laws.",
      },
    ],
    example:
      "Imagine a person who works in a shop every day and receives a monthly salary. Another person owns a small food business and earns money from customers. Both are working, but their work arrangements are different.",
    takeaway:
      "Understanding your work arrangement helps you know what to expect and what protections may apply.",
    question:
      "Which of these is an example of self-employment?",
    options: [
      "A person receiving a monthly salary from a company",
      "A person running their own tailoring business",
      "A person working as an employee in a bank",
    ],
    answer: 1,
  },

  "fair-income": {
    number: "02",
    title: "Fair Pay and Income",
    description:
      "Learn about wages, earnings, payment agreements, deductions and the importance of receiving fair and timely payment.",
    sections: [
      {
        heading: "What does fair pay mean?",
        content:
          "Fair pay means receiving payment that reflects the agreed work and complies with applicable laws and agreements. Workers should understand how much they will earn and when they will be paid.",
      },
      {
        heading: "Different ways workers earn",
        content:
          "Some workers receive monthly salaries, while others earn daily wages, commissions, fees or payment for each job completed. Independent workers may have different earnings from one day to another.",
      },
      {
        heading: "Understand deductions",
        content:
          "A deduction is an amount taken out of a worker's payment. Workers should understand why deductions are made and whether they are permitted under the relevant agreement and applicable law.",
      },
      {
        heading: "Keep payment records",
        content:
          "Keep records of payments, agreed rates, receipts and relevant messages. These records can help clarify disagreements about payment.",
      },
    ],
    example:
      "A delivery rider agrees with a business to receive a certain amount for each completed delivery. Keeping a record of completed deliveries and payments can help the rider identify unpaid work.",
    takeaway:
      "Know what you agreed to earn, understand deductions and keep records of your payments.",
    question:
      "Why should workers keep payment records?",
    options: [
      "To make their work more complicated",
      "To help track earnings and resolve payment disagreements",
      "To avoid discussing payment",
    ],
    answer: 1,
  },

  "working-conditions-safety": {
    number: "03",
    title: "Working Conditions and Safety",
    description:
      "Understand workplace safety, working hours, rest periods and practical ways to reduce risks while working.",
    sections: [
      {
        heading: "What are working conditions?",
        content:
          "Working conditions are the circumstances in which people perform their jobs. They include working hours, rest periods, the work environment, available equipment and the treatment workers receive.",
      },
      {
        heading: "Why workplace safety matters",
        content:
          "A safe working environment helps protect workers from preventable injuries and illnesses. Safety matters in offices, factories, markets, workshops, construction sites and on the road.",
      },
      {
        heading: "Recognising workplace risks",
        content:
          "Risks may include slippery floors, unsafe electrical connections, dangerous equipment, poor ventilation, excessive noise or unsafe working practices.",
      },
      {
        heading: "Taking safety seriously",
        content:
          "Workers should follow appropriate safety procedures, use suitable protective equipment where required and report hazards through available channels.",
      },
    ],
    example:
      "A mechanic working in a workshop notices that a machine has a damaged electrical connection. Reporting the problem before continuing to use the machine can help prevent an accident.",
    takeaway:
      "Safety is not an extra benefit. It is an important part of decent working conditions.",
    question:
      "What should a worker do after noticing a workplace hazard?",
    options: [
      "Ignore it",
      "Report it through an appropriate channel",
      "Encourage others to use the unsafe equipment",
    ],
    answer: 1,
  },

  "social-protection": {
    number: "04",
    title: "Social Protection",
    description:
      "Discover how pensions, health insurance, injury protection and other forms of social protection can support workers.",
    sections: [
      {
        heading: "What is social protection?",
        content:
          "Social protection refers to policies and programmes that help people manage risks and difficulties throughout life. These may include illness, workplace injuries, unemployment, disability and old age.",
      },
      {
        heading: "Why workers need protection",
        content:
          "A worker may earn regularly today but experience illness, an accident or a loss of income tomorrow. Social protection can help reduce the financial difficulties that such situations create.",
      },
      {
        heading: "Examples of social protection",
        content:
          "Examples include pension arrangements, health insurance, employment injury protection, maternity protection and other social security programmes. The benefits and eligibility requirements differ across schemes.",
      },
      {
        heading: "Protection for different workers",
        content:
          "Social protection is important for employees, self-employed people, traders, artisans, drivers and platform workers. Workers should learn about schemes that are available to them and understand their requirements.",
      },
    ],
    example:
      "Consider a commercial bus driver who earns money from daily trips. If an accident prevents the driver from working, the loss of daily income can create financial difficulties. Suitable protection arrangements can help reduce some of these risks.",
    takeaway:
      "Social protection helps people manage risks that can affect their income, health and future security.",
    question:
      "Which of these is an example of social protection?",
    options: [
      "A pension arrangement",
      "A shopping discount",
      "A daily work timetable",
    ],
    answer: 0,
  },

  "equality-inclusion": {
    number: "05",
    title: "Equality and Fair Treatment",
    description:
      "Understand discrimination, equal opportunities, inclusion and the importance of treating workers fairly.",
    sections: [
      {
        heading: "What is equality at work?",
        content:
          "Equality at work means that people should have fair opportunities and should not face unlawful discrimination because of personal characteristics protected by applicable laws.",
      },
      {
        heading: "Understanding discrimination",
        content:
          "Discrimination occurs when someone is treated unfairly for a reason that is prohibited by law or relevant workplace rules. It can affect recruitment, promotion, payment and other aspects of working life.",
      },
      {
        heading: "What is inclusion?",
        content:
          "Inclusion means creating an environment where people can participate, contribute and be treated with dignity and respect.",
      },
      {
        heading: "Promoting fair treatment",
        content:
          "Workplaces can promote fair treatment through transparent policies, respectful communication, fair recruitment and appropriate procedures for handling complaints.",
      },
    ],
    example:
      "Imagine two applicants who meet the requirements for a job. Rejecting one solely because of a characteristic protected by applicable law may amount to discrimination.",
    takeaway:
      "Everyone deserves dignity, respect and fair treatment at work.",
    question:
      "Which action supports inclusion at work?",
    options: [
      "Excluding people from opportunities unfairly",
      "Respecting workers and providing fair opportunities",
      "Ignoring workplace complaints",
    ],
    answer: 1,
  },

  "algorithmic-management": {
    number: "06",
    title: "Technology and the Changing World of Work",
    description:
      "Explore how digital platforms, artificial intelligence and automated decisions are changing the way people work.",
    sections: [
      {
        heading: "Technology and work",
        content:
          "Technology has changed how people find jobs, communicate with customers, deliver services and manage their work. Many people now earn income through digital platforms and online services.",
      },
      {
        heading: "What is platform work?",
        content:
          "Platform work involves using a digital platform to connect people who provide services with customers or organisations. Examples include some delivery, transport and freelance services.",
      },
      {
        heading: "Understanding automated decisions",
        content:
          "Some digital platforms use computer systems to allocate tasks, calculate ratings, monitor performance or make decisions affecting workers. These systems can influence how workers experience their jobs.",
      },
      {
        heading: "Opportunities and challenges",
        content:
          "Technology can create new opportunities and make work more flexible. However, workers may also face concerns about income stability, ratings, access to information and how decisions are made.",
      },
    ],
    example:
      "A delivery rider receives jobs through a mobile application. The application may also display customer ratings and information about completed deliveries. Understanding how these systems work can help the rider make informed decisions.",
    takeaway:
      "Technology creates opportunities, but workers should also understand how digital systems affect their work.",
    question:
      "What is one possible use of automated systems on a work platform?",
    options: [
      "Allocating tasks to workers",
      "Replacing every workplace rule",
      "Guaranteeing every worker a fixed income",
    ],
    answer: 0,
  },

  "worker-voice": {
    number: "07",
    title: "Worker Voice and Representation",
    description:
      "Learn how workers can raise concerns, organise, join associations or unions and participate in decisions affecting their work.",
    sections: [
      {
        heading: "What is worker voice?",
        content:
          "Worker voice means having opportunities to express opinions, raise concerns and contribute to discussions about working conditions and other matters affecting work.",
      },
      {
        heading: "Why representation matters",
        content:
          "Workers may find it difficult to address certain problems alone. Representation can help workers communicate shared concerns and participate in discussions with employers or other relevant parties.",
      },
      {
        heading: "Unions and worker associations",
        content:
          "Trade unions and worker associations provide different forms of representation and collective support. Their roles, membership requirements and legal positions may differ.",
      },
      {
        heading: "Speaking up constructively",
        content:
          "Workers can raise concerns through appropriate workplace channels, representatives, associations or other lawful processes available to them.",
      },
    ],
    example:
      "A group of independent riders experience similar difficulties with payment arrangements. They may discuss their concerns through an association and seek a constructive way to communicate them.",
    takeaway:
      "Workers should have meaningful opportunities to express concerns and participate in decisions affecting their working lives.",
    question:
      "What is one purpose of worker representation?",
    options: [
      "Preventing workers from expressing concerns",
      "Helping workers communicate shared concerns",
      "Removing all workplace responsibilities",
    ],
    answer: 1,
  },
};

type LessonSlug = keyof typeof lessons;

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!(slug in lessons)) {
    notFound();
  }

  const lesson = lessons[slug as LessonSlug];

  return (
    <main>
      <section className="bg-cream">
        <div className="section">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm font-medium text-teal hover:underline"
          >
            <ArrowLeft size={16} />
            Back to learning topics
          </Link>

          <div className="mt-10 max-w-3xl">
            <p className="eyebrow">
              SiseGidi Learning Space · Lesson {lesson.number}
            </p>

            <h1 className="mt-4 text-4xl font-semibold leading-tight text-navy sm:text-5xl">
              {lesson.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-ink/70">
              {lesson.description}
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal/10 text-teal">
              <BookOpen size={21} />
            </span>
            <div>
              <p className="font-semibold text-navy">Read and understand</p>
              <p className="text-sm text-ink/60">
                Simple explanations for everyday working life.
              </p>
            </div>
          </div>

          <div className="space-y-9">
            {lesson.sections.map((section, index) => (
              <article key={section.heading}>
                <h2 className="text-xl font-semibold text-navy">
                  {index + 1}. {section.heading}
                </h2>
                <p className="mt-3 leading-8 text-ink/75">
                  {section.content}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-teal/20 bg-teal/5 p-6">
            <div className="flex items-center gap-2 text-teal">
              <Lightbulb size={20} />
              <h2 className="font-semibold">A practical example</h2>
            </div>
            <p className="mt-3 leading-7 text-ink/80">
              {lesson.example}
            </p>
          </div>

          <div className="mt-6 rounded-2xl bg-navy p-6 text-cream">
            <div className="flex items-center gap-2 text-sunshine">
              <CheckCircle2 size={20} />
              <h2 className="font-semibold">What to remember</h2>
            </div>
            <p className="mt-3 leading-7 text-cream/85">
              {lesson.takeaway}
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-navy/10 bg-white p-6 shadow-card">
            <p className="eyebrow">Check your understanding</p>
            <h2 className="mt-3 text-xl font-semibold text-navy">
              {lesson.question}
            </h2>
            <ul className="mt-5 space-y-3">
              {lesson.options.map((option, index) => (
                <li
                  key={option}
                  className="rounded-xl bg-cream p-4 text-sm leading-relaxed text-ink"
                >
                  {String.fromCharCode(65 + index)}. {option}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink/60">
              Think about your answer before moving on. We'll make this
              knowledge check interactive in the next stage.
            </p>
          </div>

          <div className="mt-10 border-t border-navy/10 pt-6">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 font-semibold text-teal hover:underline"
            >
              <ArrowLeft size={16} />
              Explore other learning topics
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
