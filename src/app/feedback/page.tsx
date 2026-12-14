
"use client";

import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

export default function FeedbackPage() {
  const [feedbackType, setFeedbackType] = useState("general_feedback");
  const [rating, setRating] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("");

    if (feedbackType === "article_reaction" && !rating) {
      setStatus("Please select whether the article was helpful.");
      return;
    }

    if (
      feedbackType === "general_feedback" &&
      !message.trim()
    ) {
      setStatus("Please enter your feedback.");
      return;
    }

    if (
      feedbackType === "topic_suggestion" &&
      !topic.trim()
    ) {
      setStatus("Please enter a topic suggestion.");
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from("sisegidi_feedback")
      .insert({
        feedback_type: feedbackType,
        rating: rating || null,
        topic: topic.trim() || null,
        message: message.trim() || null,
      });

    setLoading(false);

    if (error) {
      setStatus(
        "We couldn't submit your response. Please try again."
      );
      return;
    }

    setStatus("Thank you! Your response has been received.");

    setRating("");
    setTopic("");
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-[#FFFDF8] px-5 py-16 text-[#142B3B]">
      <div className="mx-auto max-w-2xl">
        <a
          href="/"
          className="mb-10 inline-block text-sm font-semibold text-[#168B80] hover:underline"
        >
          ← Back to SiseGidi
        </a>

        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#168B80]">
            Your voice matters
          </p>

          <h1 className="mb-4 text-4xl font-bold leading-tight">
            Help us make SiseGidi better.
          </h1>

          <p className="text-base leading-7 text-gray-600">
            We want SiseGidi to provide information that
            genuinely helps workers understand their rights
            and protections. Tell us about your experience
            or suggest what we should improve.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-7 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div>
            <label
              htmlFor="feedbackType"
              className="mb-2 block font-semibold"
            >
              What would you like to share?
            </label>

            <select
              id="feedbackType"
              value={feedbackType}
              onChange={(e) => {
                setFeedbackType(e.target.value);
                setRating("");
                setTopic("");
                setMessage("");
                setStatus("");
              }}
              className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-[#168B80]"
            >
              <option value="general_feedback">
                General feedback
              </option>
              <option value="topic_suggestion">
                Suggest a learning topic
              </option>
              <option value="article_reaction">
                Rate a learning article
              </option>
            </select>
          </div>

          {feedbackType === "article_reaction" && (
            <>
              <div>
                <label
                  htmlFor="article"
                  className="mb-2 block font-semibold"
                >
                  Which article are you rating?
                </label>
                <input
                  id="article"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Enter the article title"
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#168B80]"
                />
              </div>

              <div>
                <p className="mb-3 font-semibold">
                  Was the article helpful?
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setRating("helpful")}
                    className={`rounded-lg border px-5 py-3 font-medium ${
                      rating === "helpful"
                        ? "border-[#168B80] bg-[#E5F4F0] text-[#126B63]"
                        : "border-gray-300"
                    }`}
                  >
                    👍 Helpful
                  </button>

                  <button
                    type="button"
                    onClick={() => setRating("not_helpful")}
                    className={`rounded-lg border px-5 py-3 font-medium ${
                      rating === "not_helpful"
                        ? "border-[#168B80] bg-[#E5F4F0] text-[#126B63]"
                        : "border-gray-300"
                    }`}
                  >
                    Not helpful
                  </button>
                </div>
              </div>
            </>
          )}

          {feedbackType === "topic_suggestion" && (
            <div>
              <label
                htmlFor="topic"
                className="mb-2 block font-semibold"
              >
                What topic would you like us to cover?
              </label>

              <textarea
                id="topic"
                rows={4}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Suggest a topic..."
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#168B80]"
              />
            </div>
          )}

          {feedbackType === "general_feedback" && (
            <div>
              <label
                htmlFor="message"
                className="mb-2 block font-semibold"
              >
                Tell us about your experience
              </label>

              <textarea
                id="message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What did you find useful? What can we improve?"
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#168B80]"
              />
            </div>
          )}

          <p className="text-sm leading-6 text-gray-500">
            Your feedback is anonymous. Please don't include
            personal or sensitive information.
          </p>

          {status && (
            <p
              role="status"
              className="rounded-lg bg-[#F1F6F3] p-3 text-sm font-medium text-[#153B46]"
            >
              {status}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#168B80] px-6 py-4 font-semibold text-white transition hover:bg-[#126B63] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit feedback"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          SiseGidi — Work matters. Know your rights.
        </p>
      </div>
    </main>
  );
}

