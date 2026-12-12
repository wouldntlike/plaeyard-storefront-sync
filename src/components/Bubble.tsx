import type { ReactNode } from "react";

// Rounded content card in the about page's style: a panel card with a dark
// pill title and italic support line, a light grey "outline" card, and a dark
// plum card. Used by the shipping & returns and order support pages.
export function Bubble({
  title,
  support,
  children,
  dark,
  outline,
  className = "",
}: {
  title?: ReactNode;
  support?: ReactNode;
  children: ReactNode;
  dark?: boolean;
  outline?: boolean;
  className?: string;
}) {
  if (dark) {
    return (
      <section className={`rounded-[14px] bg-plum p-6 text-cream sm:p-10 ${className}`}>
        {children}
      </section>
    );
  }
  return (
    <section
      className={`rounded-[14px] p-6 sm:p-10 ${outline ? "bg-[#f5f5f5]" : "bg-panel"} ${className}`}
    >
      {title && (
        <h2 className="inline-block w-fit max-w-full rounded-[18px] bg-plum px-3.5 py-1.5 text-display text-[14px] font-bold leading-snug text-cream text-balance sm:rounded-full sm:px-4 sm:text-[17px] sm:text-nowrap">
          {title}
        </h2>
      )}
      {support && (
        <p className="mt-4 text-[13px] font-semibold italic leading-snug text-plum sm:text-[15px]">
          {support}
        </p>
      )}
      <div
        className={`${title || support ? "mt-5" : ""} space-y-5 text-[16px] leading-relaxed text-plum/80 sm:text-[18px]`}
      >
        {children}
      </div>
    </section>
  );
}
