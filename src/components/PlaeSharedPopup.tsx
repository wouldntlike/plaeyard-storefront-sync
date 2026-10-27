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
      className="fixed inset-0 z-[80] flex items-center justify-center bg-plum px-6 py-20"
      role="dialog"
      aria-modal="true"
      aria-label="your plae has been shared"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="close"
        className="absolute right-5 top-5 grid size-10 place-items-center rounded-full text-blush transition-colors hover:bg-blush/15"
      >
        <X className="size-5" />
      </button>

      <div
        className="w-full max-w-lg text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-3xl font-bold lowercase text-blush sm:text-5xl">
          your plae has been shared.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-blush/90 sm:text-xl">
          thank you for letting us into your world. every answer helps us build
          a plaeyard that feels a little more like you.
        </p>
        <p className="mt-4 text-base text-blush/70 sm:text-lg">
          come as you are, see where it takes you.
        </p>
        <Link
          to="/shop"
          onClick={onClose}
          className="label-caps mt-9 inline-block rounded-full bg-blush px-9 py-3.5 text-[11px] text-plum transition-colors hover:bg-blush/90"
        >
          find your next plae
        </Link>
      </div>
    </div>
  );
}
