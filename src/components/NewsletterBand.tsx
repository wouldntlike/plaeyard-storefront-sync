import { EmailCapture } from "./EmailCapture";

export function NewsletterBand() {
  return (
    <section className="bg-blush py-20 sm:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <h2 className="text-display text-4xl text-plum sm:text-5xl">
          be first when the bottles drop.
        </h2>
        <p className="mt-3 max-w-md text-sm text-plum/70">
          one email, no noise. we'll tell you the moment they land.
        </p>
        <EmailCapture tags={["newsletter"]} buttonLabel="subscribe" className="mt-7 justify-center" />
      </div>
    </section>
  );
}
