const MESSAGE = "free US shipping on orders over $75";

export function MarqueeBar() {
  const items = Array.from({ length: 12 });
  return (
    <div className="overflow-hidden bg-plum py-2">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0" aria-hidden={group === 1}>
            {items.map((_, i) => (
              <span
                key={i}
                className="label-caps px-6 text-[10px] whitespace-nowrap text-cream/90"
              >
                {MESSAGE}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
