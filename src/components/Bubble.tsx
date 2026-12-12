import type { ReactNode } from "react";

// Rounded content card shared by the about and community pages.
export function Bubble({
  title,
  support,
  supportNowrap,
  children,
  dark,
  outline,
}: {
  title?: string;
  support?: ReactNode;
  supportNowrap?: boolean;
  children: ReactNode;
  dark?: boolean;
  outline?: boolean;
}) {
  if (dark) {
    return (
      <section className="rounded-[28px] border-2 border-blush bg-plum p-6 text-blush shadow-card sm:p-10">
        {children}
      </section>
    );
  }
  return (
    <section
      className={`rounded-[28px] p-6 shadow-card sm:p-10 ${
        outline ? "border-2 border-blush bg-transparent" : "bg-blush-soft"
      }`}
    >
      {title && (
        <h2
          className={`inline-block w-fit max-w-full rounded-full px-3.5 py-1.5 text-display text-[clamp(8px,4vw_-_4px,14px)] font-bold leading-snug text-nowrap sm:px-4 sm:py-1.5 sm:text-[17px] ${
            outline ? "bg-blush text-plum" : "bg-plum text-blush"
          }`}
        >
          {title}
        </h2>
      )}
      {support && (
        <p
          className={`mt-4 font-semibold italic leading-snug ${
            outline ? "text-blush" : "text-plum"
          } ${
            supportNowrap
              ? "text-nowrap text-[clamp(9px,4.4vw_-_4px,13px)] sm:text-[15px]"
              : "text-[13px] sm:text-[15px]"
          }`}
        >
          {support}
        </p>
      )}
      <div
        className={`${title || support ? "mt-5" : ""} space-y-5 text-[16px] leading-relaxed sm:text-[18px] ${
          outline ? "text-blush" : "text-plum/80"
        }`}
      >
        {children}
      </div>
    </section>
  );
}
