import { EmailCapture } from "./EmailCapture";

export function NewsletterBand() {
  return (
    <section
      id="newsletter"
      className="scroll-mt-24 border-t border-plum/15 bg-blush-soft py-20 sm:py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <h2 className="text-display text-4xl text-plum sm:text-5xl">be the first to plae.</h2>
        <p className="mt-3 max-w-md text-sm text-plum/80">
          sign up for launch news, community events, and all things plae
        </p>
        <EmailCapture
          tags={["newsletter"]}
          buttonLabel="subscribe"
          tone="light"
          className="mt-7 justify-center"
        />
      </div>
    </section>
  );
}
