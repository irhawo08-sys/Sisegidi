
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle,
  PlayCircle,
} from "lucide-react";

export default function LearnPage() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    {
      question: "What does decent work mean?",
      options: [
        "Having any job, regardless of the conditions",
        "Work that provides fair opportunities, rights and protection",
        "Working for many hours every day",
      ],
      answer: "Work that provides fair opportunities, rights and protection",
      explanation:
        "Decent work means people should be able to earn a living in fair, safe and respectful working conditions.",
    },
    {
      question: "Which of these is an example of a worker's right?",
      options: [
        "Being paid what was agreed",
        "Being forced to work without rest",
        "Being denied payment for completed work",
      ],
      answer: "Being paid what was agreed",
      explanation:
        "Workers should receive the payment they are entitled to for the work they do.",
    },
    {
      question: "Why is social protection important?",
      options: [
        "It prevents people from ever becoming sick",
        "It provides support when people face certain difficulties",
        "It means workers never have to save money",
      ],
      answer: "It provides support when people face certain difficulties",
      explanation:
        "Social protection can help people deal with challenges such as illness, workplace accidents and old age.",
    },
  ];

  const score = questions.filter(
    (question, index) => answers[index] === question.answer
  ).length;

  return (
    <main className="min-h-screen bg-[#FFFDF8] text-[#142B3B]">
      <nav className="sticky top-0 z-50 border-b border-[#E8EDE9] bg-[#FFFDF8]/95 px-5 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="font-extrabold text-[#153B46]">
            Ṣiṣẹ́ gidi
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-[#168B80]"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>
        </div>
      </nav>

      <section className="bg-[#153B46] px-5 py-16 text-white md:py-24">
        <div className="mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-[#F6C85F]">
            <BookOpen size={16} />
            SiseGidi Learning Centre
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
            What Is Decent Work?
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
            Everyone deserves to work with dignity, receive fair treatment
            and have some protection. But what does decent work really mean?
            Let's break it down in simple terms.
          </p>

          <a
            href="#video"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F6C85F] px-6 py-3 font-bold text-[#142B3B] transition hover:bg-white"
          >
            <PlayCircle size={19} />
            Watch the lesson
          </a>
        </div>
      </section>

      <section
        id="video"
        className="mx-auto max-w-4xl px-5 py-14"
      >
        <div className="mb-6">
          <span className="text-sm font-bold uppercase tracking-wider text-[#168B80]">
            Watch and learn
          </span>

          <h2 className="mt-3 text-2xl font-bold md:text-3xl">
            What Is Decent Work?
          </h2>

          <p className="mt-3 leading-7 text-[#61717A]">
            Watch this explanation from the International Labour
            Organization (ILO) to understand what decent work means.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl bg-[#153B46] shadow-sm">
          <div className="aspect-video">
            <iframe
              className="h-full w-full"
              src="https://www.youtube-nocookie.com/embed/teHd0SZxHi0"
              title="What is decent work? - International Labour Organization"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>

        <p className="mt-3 text-xs text-[#87949A]">
          Video source: International Labour Organization.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-14">
        <h2 className="text-2xl font-extrabold md:text-3xl">
          Understanding Decent Work
        </h2>

        <p className="mt-5 leading-8 text-[#52636C]">
          Decent work simply means having work that allows you to earn a
          living while being treated fairly and with respect. It is not
          just about having a job. It is also about how you are treated
          while doing that job.
        </p>

        <p className="mt-4 leading-8 text-[#52636C]">
          Think about a market woman who spends the whole day selling
          goods, a bus driver carrying passengers, a cleaner working in
          an office, or a dispatch rider delivering packages. Their jobs
          may be different, but they all deserve fair treatment and
          protection.
        </p>

        <div className="mt-8 rounded-2xl border border-[#E5ECE7] bg-[#F1F6F3] p-6">
          <h3 className="text-lg font-bold">Remember this</h3>
          <p className="mt-2 leading-7 text-[#52636C]">
            Decent work is not only about the amount of money someone
            earns. It is also about fairness, safety, respect, rights
            and protection.
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-extrabold md:text-3xl">
            The Four Important Parts of Decent Work
          </h2>

          <p className="mt-4 leading-7 text-[#61717A]">
            The International Labour Organization explains decent work
            through four important areas.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E8EDE9] p-6">
              <div className="text-2xl">💼</div>
              <h3 className="mt-3 font-bold">1. Jobs and opportunities</h3>
              <p className="mt-2 text-sm leading-7 text-[#61717A]">
                People should have opportunities to find work and earn
                a living.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E8EDE9] p-6">
              <div className="text-2xl">⚖️</div>
              <h3 className="mt-3 font-bold">2. Rights at work</h3>
              <p className="mt-2 text-sm leading-7 text-[#61717A]">
                Workers should be treated fairly, paid as agreed and
                protected from unfair treatment.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E8EDE9] p-6">
              <div className="text-2xl">🛡️</div>
              <h3 className="mt-3 font-bold">3. Social protection</h3>
              <p className="mt-2 text-sm leading-7 text-[#61717A]">
                People should have support when they face challenges
                such as illness, accidents or old age.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E8EDE9] p-6">
              <div className="text-2xl">🗣️</div>
              <h3 className="mt-3 font-bold">4. Workers' voices</h3>
              <p className="mt-2 text-sm leading-7 text-[#61717A]">
                Workers should be able to express concerns, discuss
                working conditions and have their voices heard.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14">
        <div className="rounded-3xl bg-[#F1F6F3] p-6 md:p-9">
          <h2 className="text-2xl font-extrabold">
            Let's check what you've learned
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#61717A]">
            Answer these three questions to test your understanding.
          </p>

          <div className="mt-8 space-y-8">
            {questions.map((question, index) => (
              <div key={index}>
                <h3 className="font-bold">
                  {index + 1}. {question.question}
                </h3>

                <div className="mt-4 space-y-3">
                  {question.options.map((option) => (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm transition ${
                        answers[index] === option
                          ? "border-[#168B80] bg-white"
                          : "border-[#E0E8E2] bg-white/60"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${index}`}
                        value={option}
                        checked={answers[index] === option}
                        onChange={() => {
                          setAnswers((previous) => ({
                            ...previous,
                            [index]: option,
                          }));
                          setSubmitted(false);
                        }}
                        className="mt-1 accent-[#168B80]"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>

                {submitted && (
                  <p className="mt-3 text-sm leading-6 text-[#52636C]">
                    {answers[index] === question.answer
                      ? "Correct! "
                      : "Not quite. "}
                    {question.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={() => setSubmitted(true)}
            disabled={Object.keys(answers).length !== questions.length}
            className="mt-8 rounded-full bg-[#168B80] px-7 py-3 font-bold text-white transition hover:bg-[#116F67] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Check my answers
          </button>

          {submitted && (
            <div className="mt-6 rounded-2xl bg-white p-5">
              <div className="flex items-center gap-2 font-bold text-[#168B80]">
                <CheckCircle size={20} />
                Your result
              </div>
              <p className="mt-2 text-lg font-extrabold">
                You scored {score} out of {questions.length}.
              </p>
              <p className="mt-2 text-sm text-[#61717A]">
                {score === 3
                  ? "Excellent! You understand the basics of decent work."
                  : "Good effort. Read through the explanations and try again."}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#153B46] px-5 py-12 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-extrabold">
            Your work matters. Your rights matter too.
          </h2>

          <p className="mt-4 leading-7 text-white/75">
            Keep learning about your rights, protections and opportunities
            at work.
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F6C85F] px-6 py-3 font-bold text-[#142B3B] transition hover:bg-white"
          >
            Return to SiseGidi
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
