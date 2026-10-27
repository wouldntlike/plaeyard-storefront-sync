import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, X } from "lucide-react";
import { subscribeEmail } from "@/lib/customers.functions";
import heroAsset from "@/assets/plaeyard-hero-mat-v2.png.asset.json";

const STORAGE_KEY = "plaeyard-welcome-popup-seen";

export function WelcomePopup() {
  const subscribe = useServerFn(subscribeEmail);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setOpen(false);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const result = await subscribe({
        data: { email: email.trim(), tags: ["newsletter", "welcome-popup"] },
      });
      if (result.ok) {
        setDone(true);
        sessionStorage.setItem(STORAGE_KEY, "1");
        setTimeout(close, 2200);
      } else {
        setError(result.message);
      }
    } catch {
      setError("something went wrong. try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-plum/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="welcome to plaeyard"
      onClick={close}
    >
      <div
        className="relative w-full max-w-sm overflow-hidden rounded-[24px] bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          aria-label="close"
          className="absolute right-3 top-3 z-10 grid size-8 place-items-center rounded-full bg-card/90 text-plum shadow transition-colors hover:bg-card"
        >
          <X className="size-4" />
        </button>

        <img
          src={heroAsset.url}
          alt="plaeyard mat"
          className="aspect-[4/3.4] w-full object-cover"
        />

        <div className="px-6 pb-8 pt-6 text-center">
          {done ? (
            <p className="text-display py-10 text-2xl text-plum">
              you're on the list
            </p>
          ) : (
            <>
              <h2 className="text-display text-3xl text-plum">
                welcome to plaeyard
                <br />
                <span className="text-xl">{"\u00a0"}</span>
              </h2>
              <p className="mt-2 text-sm text-plum/70">
                sign up for first access to new drops, restocks, community events and all things plae.{"\u00a0"}
              </p>
              <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email"
                  aria-label="Email address"
                  className="h-12 w-full rounded-full bg-background px-5 text-sm text-plum outline-none ring-1 ring-plum/15 transition-shadow placeholder:text-plum/50 focus:ring-2 focus:ring-blush"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="grid h-12 w-full place-items-center rounded-full bg-plum text-sm font-semibold lowercase tracking-wide text-cream transition-colors hover:bg-plum/90 disabled:opacity-60"
                >
                  {loading ? <Loader2 className="size-4 animate-spin" /> : "sign up"}
                </button>
              </form>
              {error ? (
                <p className="mt-3 text-xs text-destructive">{error}</p>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
