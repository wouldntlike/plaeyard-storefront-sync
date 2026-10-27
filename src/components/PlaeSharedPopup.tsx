import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function PlaeSharedPopup({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-plum/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="your plae has been shared"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-[24px] bg-cream p-7 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="close"
          className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-cream text-plum shadow transition-colors hover:bg-blush-soft"
        >
          <X className="size-4" />
        </button>

        <h2 className="inline-block rounded-full bg-blush px-5 py-2 text-xl font-bold text-plum sm:text-2xl">
          your plae has been shared.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-plum/80">
          thank you for letting us into your world. every answer helps us build
          a plaeyard that feels a little more like you.
        </p>
        <p className="mt-2 text-sm text-plum/60">
          come as you are, see where it takes you.
        </p>
        <Link
          to="/shop"
          onClick={onClose}
          className="label-caps mt-6 inline-block rounded-full bg-plum px-8 py-3 text-[11px] text-cream transition-colors hover:bg-plum/90"
        >
          find your next plae
        </Link>
      </div>
    </div>
  );
}
