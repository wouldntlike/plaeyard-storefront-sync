import { EmailCapture } from "./EmailCapture";

export function NewsletterBand() {
  return (
    <section className="border-t border-plum/25 bg-plum py-20 sm:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <h2 className="text-display text-4xl text-blush sm:text-5xl">
          be the first to plae.
        </h2>
        <p className="mt-3 max-w-md text-sm text-blush/70">
          sign up for launch news, community events, and all things plae
        </p>
        <EmailCapture tags={["newsletter"]} buttonLabel="subscribe" tone="dark" className="mt-7 justify-center" />
      </div>
    </section>
  );
}
