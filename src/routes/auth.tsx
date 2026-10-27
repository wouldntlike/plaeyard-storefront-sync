import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "sign in · plaeyard" },
      { name: "description", content: "sign in to plaeyard." },
      { property: "og:title", content: "sign in · plaeyard" },
      { property: "og:description", content: "sign in to plaeyard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async () => {
    setBusy(true);
    setMessage("");
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        navigate({ to: "/admin" });
      } else {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        setMessage("check your email to confirm your account, then sign in.");
      }
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <SiteLayout>
      <div className="bg-blush">
        <section className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center px-5 py-16">
          <div className="rounded-3xl bg-cream p-8 shadow-[0_10px_30px_-15px_rgba(56,21,33,0.25)]">
            <h1 className="inline-block rounded-full bg-blush-soft px-4 py-1 text-xl font-bold text-plum">
              {mode === "signin" ? "sign in" : "create account"}
            </h1>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email"
              autoComplete="email"
              className="mt-6 w-full rounded-full border border-plum/20 bg-transparent px-5 py-3 text-plum placeholder:text-plum/40 focus:outline-none focus:ring-2 focus:ring-blush"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              className="mt-3 w-full rounded-full border border-plum/20 bg-transparent px-5 py-3 text-plum placeholder:text-plum/40 focus:outline-none focus:ring-2 focus:ring-blush"
            />
            {message && <p className="mt-3 text-sm text-plum/80">{message}</p>}
            <button
              disabled={busy || !email.trim() || !password}
              onClick={onSubmit}
              className="label-caps mt-5 w-full rounded-full bg-plum px-8 py-3 text-[11px] text-cream disabled:opacity-40"
            >
              {mode === "signin" ? "sign in" : "sign up"}
            </button>
            <button
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                setMessage("");
              }}
              className="mt-4 w-full text-center text-sm text-plum/60 underline underline-offset-4"
            >
              {mode === "signin" ? "need an account? sign up" : "already have an account? sign in"}
            </button>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
