import heroSrc from "@/assets/coming-soon-mat.jpg";
import wordmarkSrc from "@/assets/plaeyard-wordmark.png";
import { EmailCapture } from "./EmailCapture";
import { PasswordUnlock } from "./PasswordUnlock";

export function ComingSoon() {
  return (
    <main className="relative isolate flex min-h-screen overflow-hidden bg-plum md:bg-[#eeeeee]">
      <img
        src={heroSrc}
        alt="woman holding a plum plaeyard mat"
        width={1400}
        height={2101}
        className="absolute inset-0 size-full object-cover object-[50%_30%] md:object-contain md:object-right"
      />
      <div className="hero-scrim absolute inset-0" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-between px-5 py-7 sm:px-8 sm:py-9">
        <img
          src={wordmarkSrc}
          alt="plaeyard"
          width={1400}
          height={391}
          className="h-8 w-auto self-center sm:h-10"
        />

        <div className="max-w-xl pb-6 sm:pb-10">
          <p className="label-caps text-[10px] text-blush sm:text-xs">come as you are</p>
          <h1 className="mt-3 text-display text-2xl text-cream sm:text-4xl">welcome to the plaeyard </h1>
          <p className="mt-4 max-w-md text-xs font-bold tracking-[0.06em] text-cream sm:text-sm">
            be the first to plae
          </p>

          <EmailCapture
            tags={["newsletter", "coming-soon"]}
            buttonLabel="join the list"
            placeholder="your email"
            tone="dark"
            className="mt-7"
          />
          <div className="mt-6">
            <PasswordUnlock />
          </div>
        </div>
      </div>
    </main>
  );
}