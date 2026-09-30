import heroAsset from "@/assets/plaeyard-hero-mat-v2.png.asset.json";
import wordmarkAsset from "@/assets/plaeyard-wordmark.png.asset.json";
import { EmailCapture } from "./EmailCapture";

export function ComingSoon() {
  return (
    <main className="relative isolate flex min-h-screen overflow-hidden bg-plum">
      <img
        src={heroAsset.url}
        alt="woman carrying a rolled plaeyard mat by the water"
        width={1920}
        height={1824}
        className="absolute inset-0 size-full object-cover object-center"
      />
      <div className="hero-scrim absolute inset-0" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-between px-5 py-7 sm:px-8 sm:py-9">
        <img
          src={wordmarkAsset.url}
          alt="plaeyard"
          width={1920}
          height={537}
          className="h-8 w-auto self-center sm:h-10"
        />

        <div className="max-w-xl pb-6 sm:pb-10">
          <p className="label-caps text-[10px] text-blush sm:text-xs">come as you are</p>
          <h1 className="mt-3 text-display text-2xl text-cream sm:text-4xl">welcome to the plaeyard </h1>
          <p className="mt-4 max-w-md text-[20px] font-bold tracking-[0.14em] text-cream sm:text-2xl">
            early drops, new products, community events.
          </p>
          <EmailCapture
            tags={["newsletter", "coming-soon"]}
            buttonLabel="join the list"
            placeholder="your email"
            tone="dark"
            className="mt-7"
          />
        </div>
      </div>
    </main>
  );
}