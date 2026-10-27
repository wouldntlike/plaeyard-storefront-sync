import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteLayout } from "@/components/SiteLayout";
import { submitQuiz } from "@/lib/quiz.functions";
import { PlaeSharedPopup } from "@/components/PlaeSharedPopup";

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
    options: ["pilates", "run club", "strength training", "yoga", "community events", "dancing"],
  },
  {
    q: "what would you love to see in the plaeyard?",
    options: ["community events", "at home flows", "plaelists", "workshops", "plaebooks", "surprise me!"],
  },
];

function FindYourPlae() {
  const [answers, setAnswers] = useState<Record<number, string[]>>({});
  const [plae, setPlae] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const send = useServerFn(submitQuiz);
  const complete =
    QUESTIONS.every((_, i) => (answers[i]?.length ?? 0) > 0) && /\S+@\S+\.\S+/.test(email.trim());
  const toggle = (i: number, opt: string) =>
    setAnswers((a) => {
      const cur = a[i] ?? [];
      return { ...a, [i]: cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt] };
    });
  const onSubmit = async () => {
    setSending(true);
    setError("");
    try {
      const byQ: Record<string, string[]> = {};
      QUESTIONS.forEach((q, i) => (byQ[q.q] = answers[i] ?? []));
      await send({ data: { email: email.trim(), answers: byQ, plae } });
      setDone(true);
      setShowPopup(true);
    } catch {
      setError("something went wrong, please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <SiteLayout>
      <div className="bg-blush">
      <section className="mx-auto max-w-2xl px-5 py-14 sm:py-20">
        <p className="label-caps text-[11px] text-plum/60">THE PLAEYARD JOURNAL</p>
        <h1 className="mt-2 text-3xl font-bold text-plum sm:text-5xl">find your plae?</h1>
        <p className="mt-3 text-base text-plum/80 sm:text-lg">
          what does plae look like to you?
        </p>

        <div className="mt-8 rounded-3xl bg-plum p-6 shadow-[0_10px_30px_-15px_rgba(56,21,33,0.45)] sm:p-8">
          <p className="text-base leading-relaxed text-blush sm:text-lg">
            We believe movement looks different on everyone, and that's what makes it special.
            Maybe it's trying something new, finding your people, slowing down, or doing something
            that makes you feel like yourself again.
          </p>
          <p className="mt-4 text-base leading-relaxed text-blush sm:text-lg">
            We want to get to know you. What you love, what you're curious about, and what makes
            you feel good.{"\u00a0\u00a0\n\n\u00a0because this plaeyard is yours, too.\u00a0\n"}
          </p>
        </div>

        {done ? (

          <div className="mt-10 rounded-3xl bg-plum p-8 text-center">
            <h2 className="text-2xl font-bold text-blush">your plae has been shared.</h2>
            <p className="mt-3 text-cream/90">
              {Object.values(answers).flat().join(" · ")}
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
                <p className="mt-2 text-xs italic text-plum/60">pick as many as you like</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.options.map((opt) => {
                    const active = (answers[i] ?? []).includes(opt);
                    return (
                      <button
                        key={opt}
                        onClick={() => toggle(i, opt)}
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
                a letter to plaeyard.
              </h2>
              <p className="mt-2 text-base leading-relaxed text-plum/80 sm:text-lg">
                We want to know about you.{"\u00a0"}Tell us what plae means to you, something you've always wanted to try, or what you'd love to see us create.
              </p>
              <textarea
                value={plae}
                onChange={(e) => setPlae(e.target.value)}
                rows={3}
                placeholder="in your own words..."
                className="mt-4 w-full rounded-2xl border border-plum/20 bg-transparent p-4 text-plum placeholder:text-plum/40 focus:outline-none focus:ring-2 focus:ring-blush"
              />
            </div>

            <div className="rounded-3xl bg-cream p-6 shadow-[0_10px_30px_-15px_rgba(56,21,33,0.25)]">
              <h2 className="inline-block rounded-full bg-blush-soft px-4 py-1 text-lg font-bold text-plum sm:text-xl">
                your email
              </h2>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email"
                className="mt-4 w-full rounded-full border border-plum/20 bg-transparent px-5 py-3 text-plum placeholder:text-plum/40 focus:outline-none focus:ring-2 focus:ring-blush"
              />
            </div>

            {error && <p className="text-sm text-plum">{error}</p>}
            <button
              disabled={!complete || sending}
              onClick={onSubmit}
              className="label-caps self-start rounded-full bg-plum px-10 py-3 text-[11px] text-cream disabled:opacity-40"
            >
              send to plaeyard
            </button>
          </div>
        )}
      </section>
      </div>
      <PlaeSharedPopup open={showPopup} onClose={() => setShowPopup(false)} />
    </SiteLayout>
  );
}
