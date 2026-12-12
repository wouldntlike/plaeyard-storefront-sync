import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2 } from "lucide-react";
import { unlockSite } from "@/lib/gate.functions";
import { PillButton } from "./PillButton";

export function PasswordUnlock() {
  const unlock = useServerFn(unlockSite);
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="label-caps text-[10px] text-cream/70 underline-offset-4 hover:text-cream hover:underline"
      >
        enter with password
      </button>
    );
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    try {
      const { ok } = await unlock({ data: { password } });
      // Always land on the home page after unlocking, whatever URL they arrived on.
      if (ok) window.location.assign("/");
      else setError(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-2">
      <div className="flex items-center gap-2">
        <input
          type="password"
          autoFocus
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
          aria-label="Password"
          autoComplete="current-password"
          className="h-11 min-w-0 flex-1 rounded-full bg-cream/10 px-5 text-sm text-cream outline-none ring-1 ring-cream/25 placeholder:text-cream/50 focus:ring-2 focus:ring-blush"
        />
        <PillButton type="submit" variant="cream" disabled={loading} className="shrink-0">
          {loading ? <Loader2 className="size-4 animate-spin" /> : "enter"}
        </PillButton>
      </div>
      {error ? <p className="text-xs text-blush">incorrect password</p> : null}
    </form>
  );
}
