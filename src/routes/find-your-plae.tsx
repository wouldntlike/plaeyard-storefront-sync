import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/find-your-plae")({
  head: () => ({
    meta: [
      { title: "find your plae? · plaeyard" },
      { name: "description", content: "answer a few questions and discover what plae means to you." },
      { property: "og:title", content: "find your plae? · plaeyard" },
      { property: "og:description", content: "answer a few questions and discover what plae means to you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FindYourPlae,
});

const QUESTIONS = [
  {
    q: "how do you like to plae?",
    options: ["moving my body", "trying something new", "taking time for myself", "a little bit of everything "],
  },
  {
    q: "what would you love to explore?",
    options: ["pilates", "yoga", "run club", "strength training", "community meet ups", "dancing"],
  },
  {
    q: "when do you feel most like you?",
    options: ["early mornings", "sunset sessions", "with my people", "alone with music"],
  },
  {
    q: "what would you enjoy most?",
    options: ["community events", "at-home flows", "outdoor meetups", "a little of everything"],
  },
];

function FindYourPlae() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [plae, setPlae] = useState("");
  const [done, setDone] = useState(false);
  const complete = Object.keys(answers).length === QUESTIONS.length;

  return (
    <SiteLayout>
      <section className="mx-auto max-w-2xl px-5 py-14 sm:py-20">
        <p className="label-caps text-[11px] text-plum/60">THE PLAEYARD JOURNAL</p>
        <h1 className="mt-2 text-3xl font-bold text-plum sm:text-5xl">find your plae?</h1>
        <p className="mt-3 text-base text-plum/80 sm:text-lg">
          what does plae look like to you?
        </p>

        {done ? (
          <div className="mt-10 rounded-3xl bg-plum p-8 text-center">
            <h2 className="text-2xl font-bold text-blush">your plae is yours.</h2>
            <p className="mt-3 text-cream/90">
              {Object.values(answers).join(" · ")}
            </p>
            {plae && <p className="mt-4 italic text-blush">“{plae}”</p>}
            <p className="mt-4 text-cream/80">come as you are, see where it takes you.</p>
            <Link
              to="/shop"
              className="label-caps mt-6 inline-block rounded-full bg-blush px-8 py-3 text-[11px] text-plum"
            >
              find your next plae
            </Link>
          </div>
        ) : (
          <div className="mt-10 flex flex-col gap-5">
            {QUESTIONS.map((item, i) => (
              <div key={item.q} className="rounded-3xl bg-cream p-6 shadow-[0_10px_30px_-15px_rgba(56,21,33,0.25)]">
                <h2 className="inline-block rounded-full bg-blush-soft px-4 py-1 text-lg font-bold text-plum sm:text-xl">
                  {item.q}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.options.map((opt) => {
                    const active = answers[i] === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => setAnswers((a) => ({ ...a, [i]: opt }))}
                        aria-pressed={active}
                        className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                          active ? "border-plum bg-plum text-cream" : "border-plum/30 text-plum hover:bg-plum/5"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="rounded-3xl bg-cream p-6 shadow-[0_10px_30px_-15px_rgba(56,21,33,0.25)]">
              <h2 className="inline-block rounded-full bg-blush-soft px-4 py-1 text-lg font-bold text-plum sm:text-xl">
                what is plae to you?
              </h2>
              <textarea
                value={plae}
                onChange={(e) => setPlae(e.target.value)}
                rows={3}
                placeholder="in your own words..."
                className="mt-4 w-full rounded-2xl border border-plum/20 bg-transparent p-4 text-plum placeholder:text-plum/40 focus:outline-none focus:ring-2 focus:ring-blush"
              />
            </div>

            <button
              disabled={!complete}
              onClick={() => setDone(true)}
              className="label-caps self-start rounded-full bg-plum px-10 py-3 text-[11px] text-cream disabled:opacity-40"
            >
              find my plae
            </button>
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
