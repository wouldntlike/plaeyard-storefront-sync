import valuesVideo from "@/assets/values-background.mp4.asset.json";

const VALUES = [
  { title: "a place to plae", copy: "one mat, one bottle, nothing you don't need." },
  { title: "durable", copy: "built to be dragged through sand, sweat and seasons." },
  { title: "yours", copy: "no rules, no levels — just the space you show up in." },
];

export function ValuesSection() {
  return (
    <section className="relative isolate overflow-hidden bg-plum py-20 text-cream sm:py-24">
      <video
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 -z-20 size-full object-cover"
      >
        <source src={valuesVideo.url} type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-plum/55" />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-3">
        {VALUES.map((value) => (
          <div key={value.title}>
            <h2 className="text-display text-3xl text-cream sm:text-4xl">{value.title}</h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/65">{value.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
