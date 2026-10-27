import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { subscribeEmail } from "@/lib/customers.functions";
import { PillButton } from "./PillButton";
import { cn } from "@/lib/utils";

interface EmailCaptureProps {
  tags: string[];
  buttonLabel?: string;
  placeholder?: string;
  tone?: "light" | "dark";
  className?: string;
}

export function EmailCapture({
  tags,
  buttonLabel = "subscribe",
  placeholder = "your email",
  tone = "light",
  className,
}: EmailCaptureProps) {
  const subscribe = useServerFn(subscribeEmail);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      const result = await subscribe({ data: { email: email.trim(), tags } });
      if (result.ok) {
        setDone(true);
        setEmail("");
        toast.success(result.message, { position: "top-center" });
      } else {
        toast.error(result.message, { position: "top-center" });
      }
    } catch {
      toast.error("something went wrong. try again.", { position: "top-center" });
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <p
        className={cn(
          "label-caps text-[11px]",
          tone === "dark" ? "text-cream/80" : "text-plum/70",
          className,
        )}
      >
        you're on the list
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex w-full max-w-md items-center gap-2", className)}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        aria-label="Email address"
        className={cn(
          "h-11 min-w-0 flex-1 rounded-full px-5 text-sm outline-none transition-shadow placeholder:text-current/75 focus:ring-2",
          tone === "dark"
            ? "bg-cream/10 text-cream ring-1 ring-cream/25 focus:ring-blush"
            : "bg-card text-plum ring-1 ring-plum/15 focus:ring-blush",
        )}
      />
      <PillButton
        type="submit"
        variant={tone === "dark" ? "cream" : "primary"}
        disabled={loading}
        className="shrink-0"
      >
        {loading ? <Loader2 className="size-4 animate-spin" /> : buttonLabel}
      </PillButton>
    </form>
  );
}
