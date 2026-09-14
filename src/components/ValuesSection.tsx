const VALUES = [
  { title: "a place to plae", copy: "one mat, one bottle, nothing you don't need." },
  { title: "durable", copy: "built to be dragged through sand, sweat and seasons." },
  { title: "yours", copy: "no rules, no levels — just the space you show up in." },
];

export function ValuesSection() {
  return (
    <section className="bg-plum py-20 text-cream sm:py-24">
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
