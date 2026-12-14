
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Users,
  BriefcaseBusiness,
  RotateCcw,
} from "lucide-react";

const questions = [
  {
    question: "What does decent work mean?",
    options: [
      "Any job that gives you money, no matter how you are treated",
      "Work that provides fair treatment, fair pay and respect for workers",
      "Only office jobs with air conditioning",
    ],
    answer: 1,
    explanation:
      "Decent work is not limited to office jobs. It is about fair treatment and good working conditions for all kinds of workers.",
  },
  {
    question: "Which of these is an example of workers having a voice?",
    options: [
      "Workers can raise concerns about their working conditions",
      "Workers must accept every decision without question",
      "Workers are not allowed to discuss workplace problems",
    ],
    answer: 0,
    explanation:
      "Workers should have opportunities to express concerns and take part in discussions about issues affecting their work.",
  },
  {
    question: "Which of these is part of decent work?",
    options: [
      "Unfair treatment",
      "Unsafe working conditions",
      "Protection when workers face certain risks",
    ],
    answer: 2,
    explanation:
      "Social protection can help people when illness, injury, old age or other difficult situations affect their ability to earn.",
  },
];

const pillars = [
  {
    number: "01",
    icon: BriefcaseBusiness,
    title: "Jobs and opportunities",
    description:
      "People should have opportunities to find work or run a business that allows them to earn a living.",
    example:
      "A young person should have a fair opportunity to learn a skill, find a job or start a small business.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Rights at work",
    description:
      "Workers should be treated fairly. Their agreed pay, dignity and other applicable rights should be respected.",
    example:
      "A cleaner, driver or shop assistant deserves respect. Their work should not be treated as unimportant.",
  },
  {
    number: "03",
    icon: HeartHandshake,
    title: "Social protection",
    description:
      "People need support when situations such as illness, work-related injury or old age affect their income.",
    example:
      "A worker who can no longer earn because of an injury may need access to appropriate support or protection.",
  },
  {
    number: "04",
    icon: Users,
    title: "Workers having a voice",
    description:
      "Workers and employers should be able to discuss workplace problems and decisions that affect them.",
    example:
      "Workers in a business or association can come together to discuss payment, safety or working hours.",
  },
];

export default function LearnPage() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const allAnswered = answers.length === questions.length;

  function chooseAnswer(questionIndex: number, optionIndex: number) {
    if (submitted) return;

    setAnswers((previous) => {
      const updated = [...previous];
      updated[questionIndex] = optionIndex;
      return updated;
    });
  }

  function restartQuiz() {
    setAnswers([]);
    setSubmitted(false);
  }

  return (
    <main className="min-h-screen bg-[#FFFDF8] text-[#142B3B]">
      {/* Navigation */}
      <nav className="border-b border-[#E5EAE6] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link
            href="/"
            className="text-lg font-extrabold tracking-tight text-[#153B46]"
          >
            Ṣiṣẹ́ gidi
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-[#168B80] hover:underline"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-[#153B46] px-5 py-16 text-white md:py-20">
        <div className="mx-auto max-w-4xl">
          <span className="mb-5 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-[#F6C85F]">
            YOUR FIRST LEARNING GUIDE
          </span>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
            What Is Decent Work?
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
            Whether you sell in the market, drive a bus, deliver packages,
            clean offices, work in a shop or sit behind a desk, your work
            matters. And you deserve to be treated fairly.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/80">
            <span className="flex items-center gap-2">
              <BookOpen size={17} />
              Easy-to-understand guide
            </span>
            <span>•</span>
            <span>About 5 minutes</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-4xl px-5 py-14">
        <div className="rounded-3xl border border-[#E6ECE7] bg-white p-6 shadow-sm md:p-9">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F4F0] text-[#168B80]">
            <Lightbulb size={25} />
          </div>

          <h2 className="text-2xl font-bold md:text-3xl">
            Let's make it simple.
          </h2>

          <p className="mt-5 text-base leading-8 text-[#455762]">
            Decent work means doing a job where you are treated fairly, paid
            what you have agreed to earn, kept reasonably safe and given
            opportunities to speak up about issues affecting your work.
          </p>

          <p className="mt-4 text-base leading-8 text-[#455762]">
            It is not only about how much money you make. It is also about
            how you are treated while making that money.
          </p>

          <div className="mt-6 rounded-2xl bg-[#F1F6F3] p-5">
            <p className="font-bold text-[#153B46]">Think about this:</p>
            <p className="mt-2 leading-7 text-[#455762]">
              Two people may earn money from their work. But one may receive
              agreed payment, work in a safe place and be treated with
              respect, while the other faces unfair treatment and has no
              support when things go wrong.
            </p>
            <p className="mt-3 font-semibold text-[#168B80]">
              Both are working, but are both experiencing decent work?
            </p>
          </div>
        </div>
      </section>

      {/* Everyday examples */}
      <section className="mx-auto max-w-4xl px-5 pb-14">
        <h2 className="text-2xl font-bold md:text-3xl">
          Decent work is for everyone
        </h2>
        <p className="mt-3 leading-7 text-[#61717A]">
          It does not matter whether you work for a company or yourself.
          Different workers may face different challenges, but every
          worker deserves dignity and fair treatment.
        </p>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#E6ECE7] bg-white p-6">
            <h3 className="font-bold text-lg">The market woman</h3>
            <p className="mt-3 leading-7 text-[#61717A]">
              She works hard to support her family. Her work deserves
              respect, and she should have access to relevant information
              about support available to her.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E6ECE7] bg-white p-6">
            <h3 className="font-bold text-lg">The dispatch rider</h3>
            <p className="mt-3 leading-7 text-[#61717A]">
              He spends long hours on the road. Road safety, fair payment
              arrangements and access to appropriate protection matter.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E6ECE7] bg-white p-6">
            <h3 className="font-bold text-lg">The cleaner</h3>
            <p className="mt-3 leading-7 text-[#61717A]">
              Her job helps keep workplaces clean. She deserves respect,
              safe working conditions and payment according to her
              agreement.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E6ECE7] bg-white p-6">
            <h3 className="font-bold text-lg">The office worker</h3>
            <p className="mt-3 leading-7 text-[#61717A]">
              He deserves clear information about his duties, agreed
              salary, working hours and the workplace rules that apply
              to him.
            </p>
          </div>
        </div>
      </section>

      {/* Four pillars */}
      <section className="bg-[#F1F6F3] px-5 py-14">
        <div className="mx-auto max-w-4xl">
          <span className="text-sm font-bold uppercase tracking-wider text-[#168B80]">
            Understanding decent work
          </span>

          <h2 className="mt-3 text-2xl font-bold md:text-3xl">
            Four important parts of decent work
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-[#61717A]">
            The International Labour Organization (ILO) explains decent
            work through four main areas. Let's understand what each one
            means in everyday life.
          </p>

          <div className="mt-8 space-y-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <article
                  key={pillar.number}
                  className="rounded-2xl border border-[#E1EAE4] bg-white p-6 md:p-7"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F4F0] text-[#168B80]">
                      <Icon size={24} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#168B80]">
                        PART {pillar.number}
                      </p>
                      <h3 className="mt-1 text-xl font-bold">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 leading-7 text-[#61717A]">
                        {pillar.description}
                      </p>

                      <div className="mt-4 rounded-xl bg-[#FFF8E7] p-4">
                        <p className="text-sm font-bold text-[#8A681B]">
                          Everyday example
                        </p>
                        <p className="mt-2 text-sm leading-6 text-[#59636A]">
                          {pillar.example}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Important reminder */}
      <section className="mx-auto max-w-4xl px-5 py-14">
        <div className="rounded-3xl bg-[#153B46] p-7 text-white md:p-9">
          <h2 className="text-2xl font-bold">
            Remember this.
          </h2>

          <p className="mt-4 leading-8 text-white/85">
            Decent work does not mean that every job is perfect or that
            every worker automatically receives the same benefits.
            Different laws, work arrangements and protection schemes
            apply to different situations.
          </p>

          <p className="mt-4 leading-8 text-white/85">
            But no worker's contribution should be treated as worthless.
            Understanding your work and the protections available to you
            is an important first step.
          </p>

          <p className="mt-5 font-bold text-[#F6C85F]">
            Your work matters. Your dignity matters too.
          </p>
        </div>
      </section>

      {/* Knowledge check */}
      <section className="bg-[#F1F6F3] px-5 py-14">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-[#168B80]">
              Quick knowledge check
            </span>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              What have you learned?
            </h2>
            <p className="mt-3 text-[#61717A]">
              Answer these three questions to check your understanding.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {questions.map((question, questionIndex) => (
              <div
                key={question.question}
                className="rounded-2xl border border-[#E1EAE4] bg-white p-6"
              >
                <p className="text-sm font-bold text-[#168B80]">
                  QUESTION {questionIndex + 1} OF {questions.length}
                </p>

                <h3 className="mt-2 text-lg font-bold">
                  {question.question}
                </h3>

                <div className="mt-4 space-y-3">
                  {question.options.map((option, optionIndex) => {
                    const selected = answers[questionIndex] === optionIndex;
                    const correct = question.answer === optionIndex;

                    let optionStyle =
                      "border-[#E5EAE6] bg-white hover:border-[#168B80]";

                    if (submitted && correct) {
                      optionStyle =
                        "border-green-500 bg-green-50 text-green-900";
                    } else if (submitted && selected && !correct) {
                      optionStyle =
                        "border-red-300 bg-red-50 text-red-900";
                    } else if (selected) {
                      optionStyle =
                        "border-[#168B80] bg-[#E8F4F0]";
                    }

                    return (
                      <button
                        type="button"
                        key={option}
                        onClick={() =>
                          chooseAnswer(questionIndex, optionIndex)
                        }
                        disabled={submitted}
                        className={`w-full rounded-xl border p-4 text-left text-sm leading-6 transition ${optionStyle}`}
                      >
                        <span className="flex items-center justify-between gap-3">
                          {option}
                          {submitted && correct && (
                            <CheckCircle2
                              size={19}
                              className="shrink-0 text-green-600"
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <p className="mt-4 rounded-xl bg-[#F1F6F3] p-4 text-sm leading-6 text-[#455762]">
                    <strong>Explanation:</strong> {question.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          {!submitted ? (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={() => setSubmitted(true)}
              className="mt-7 w-full rounded-xl bg-[#168B80] px-6 py-4 font-bold text-white transition hover:bg-[#11766D] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check my answers
            </button>
          ) : (
            <div className="mt-7 rounded-2xl border border-[#DCE9DF] bg-white p-6 text-center">
              <h3 className="text-2xl font-extrabold text-[#153B46]">
                You scored {score} out of {questions.length}!
              </h3>

              <p className="mt-3 text-[#61717A]">
                {score === 3
                  ? "Excellent! You understand the basics of decent work."
                  : "Good effort! Read the explanations and try again."}
              </p>

              <button
                type="button"
                onClick={restartQuiz}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#168B80] px-5 py-3 font-bold text-white hover:bg-[#11766D]"
              >
                <RotateCcw size={17} />
                Try again
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Further learning */}
      <section className="mx-auto max-w-4xl px-5 py-14">
        <div className="rounded-2xl border border-[#E5EAE6] bg-white p-6 md:p-8">
          <h2 className="text-xl font-bold">
            Want to learn more?
          </h2>

          <p className="mt-3 leading-7 text-[#61717A]">
            This guide is based on the International Labour Organization's
            explanation of decent work and its four main areas.
          </p>

          <a
            href="https://www.ilo.org/topics-and-sectors/decent-work-and-2030-agenda-sustainable-development"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 font-bold text-[#168B80] hover:underline"
          >
            Read the ILO explanation
            <ArrowRight size={17} />
          </a>

          <p className="mt-4 text-xs leading-5 text-[#87949A]">
            Source: International Labour Organization (ILO), Decent Work
            and the 2030 Agenda for Sustainable Development.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#142B3B] px-5 py-8 text-center text-sm text-white/70">
        <p className="font-bold text-white">Ṣiṣẹ́ gidi</p>
        <p className="mt-2">Work matters. Know your rights.</p>
        <Link
          href="/"
          className="mt-4 inline-block text-[#F6C85F] hover:underline"
        >
          Return to homepage
        </Link>
      </footer>
    </main>
  );
}

