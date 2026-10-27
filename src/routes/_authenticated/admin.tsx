import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { SiteLayout } from "@/components/SiteLayout";
import { getPlaeSubmissions, type PlaeSubmission } from "@/lib/admin.functions";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "community dashboard · plaeyard" },
      { name: "description", content: "private plaeyard community dashboard." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboard,
});

function csvEscape(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

function AdminDashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const fetchSubmissions = useServerFn(getPlaeSubmissions);
  const [filter, setFilter] = useState<string | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ["plae-submissions"],
    queryFn: () => fetchSubmissions(),
  });

  const submissions = useMemo(() => data ?? [], [data]);

  const popularity = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of submissions) {
      for (const opts of Object.values(s.answers ?? {})) {
        for (const o of opts) counts.set(o, (counts.get(o) ?? 0) + 1);
      }
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [submissions]);

  const filtered = useMemo(() => {
    if (!filter) return submissions;
    return submissions.filter((s) =>
      Object.values(s.answers ?? {}).some((opts) => opts.includes(filter)),
    );
  }, [submissions, filter]);

  const exportCsv = () => {
    const questions = [
      ...new Set(submissions.flatMap((s) => Object.keys(s.answers ?? {}))),
    ];
    const header = ["submitted_at", ...questions, "letter"];
    const rows = submissions.map((s) => [
      new Date(s.created_at).toISOString(),
      ...questions.map((q) => (s.answers?.[q] ?? []).join("; ")),
      s.letter ?? "",
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map(csvEscape).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `plae-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  return (
    <SiteLayout>
      <div className="bg-blush min-h-screen">
        <section className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-caps text-[11px] text-plum/60">PRIVATE · ADMIN ONLY</p>
              <h1 className="mt-2 text-3xl font-bold text-plum sm:text-5xl">
                community dashboard
              </h1>
              <p className="mt-3 text-base text-plum/80 sm:text-lg">
                every “find your plae” submission, in one place.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={exportCsv}
                disabled={submissions.length === 0}
                className="label-caps rounded-full bg-plum px-6 py-3 text-[11px] text-cream disabled:opacity-40"
              >
                export spreadsheet
              </button>
              <button
                onClick={signOut}
                className="label-caps rounded-full border border-plum/30 px-6 py-3 text-[11px] text-plum"
              >
                sign out
              </button>
            </div>
          </div>

          {isLoading && <p className="mt-10 text-plum/70">loading submissions…</p>}

          {error && (
            <div className="mt-10 rounded-3xl bg-cream p-8 text-center shadow-[0_10px_30px_-15px_rgba(56,21,33,0.25)]">
              <h2 className="text-xl font-bold text-plum">this page is private</h2>
              <p className="mt-3 text-plum/80">
                your account doesn’t have admin access to view community submissions.
              </p>
            </div>
          )}

          {!isLoading && !error && (
            <>
              <div className="mt-10 rounded-3xl bg-cream p-6 shadow-[0_10px_30px_-15px_rgba(56,21,33,0.25)]">
                <h2 className="inline-block rounded-full bg-blush-soft px-4 py-1 text-lg font-bold text-plum">
                  most loved answers
                </h2>
                {popularity.length === 0 ? (
                  <p className="mt-3 text-plum/70">no submissions yet.</p>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {popularity.map(([opt, count]) => (
                      <span
                        key={opt}
                        className="rounded-full bg-plum px-4 py-2 text-sm text-cream"
                      >
                        {opt} · {count}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 rounded-3xl bg-cream p-6 shadow-[0_10px_30px_-15px_rgba(56,21,33,0.25)]">
                <h2 className="inline-block rounded-full bg-blush-soft px-4 py-1 text-lg font-bold text-plum">
                  filter by interest
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => setFilter(null)}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      filter === null
                        ? "border-plum bg-plum text-cream"
                        : "border-plum/30 text-plum hover:bg-plum/5"
                    }`}
                  >
                    all ({submissions.length})
                  </button>
                  {popularity.map(([opt, count]) => (
                    <button
                      key={opt}
                      onClick={() => setFilter(filter === opt ? null : opt)}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                        filter === opt
                          ? "border-plum bg-plum text-cream"
                          : "border-plum/30 text-plum hover:bg-plum/5"
                      }`}
                    >
                      {opt} ({count})
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-5">
                {filtered.length === 0 && (
                  <p className="text-plum/70">
                    {filter ? "no submissions match this filter." : "no submissions yet."}
                  </p>
                )}
                {filtered.map((s: PlaeSubmission) => (
                  <article
                    key={s.id}
                    className="rounded-3xl bg-cream p-6 shadow-[0_10px_30px_-15px_rgba(56,21,33,0.25)]"
                  >
                    <p className="label-caps text-[11px] text-plum/50">
                      {new Date(s.created_at).toLocaleString(undefined, {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                    <div className="mt-4 flex flex-col gap-3">
                      {Object.entries(s.answers ?? {}).map(([q, opts]) => (
                        <div key={q}>
                          <p className="text-sm font-bold text-plum">{q}</p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {opts.map((o) => (
                              <span
                                key={o}
                                className="rounded-full bg-blush-soft px-3 py-1 text-xs text-plum"
                              >
                                {o}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    {s.letter && (
                      <p className="mt-4 rounded-2xl bg-blush-soft/60 p-4 text-base italic leading-relaxed text-plum">
                        “{s.letter}”
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </SiteLayout>
  );
}
