import { Icon } from "./icon";

const PRODUCTS = [
  {
    name: "Vitality Drops",
    subtitle: "Daily Energy Support",
    price: "$48",
    badge: "Bestseller",
    accent: "secondary" as const,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC31rUJogqvsEX3ifIvKIGVfiWc-nrs6j4oaKJLMHQtNzGGzYDSfWbRNeAdFvzJRtwp9lvghO-Ehi18SUtPcehZ-mrE-m4NWl9pfpR93rKVzNn3eF1BUwCFpureFAseA14tr2KC1YS77_1kTUpPgXNsGSA2IAFRH-EO604LI6FhRvgdW934eeahFQVwl5Kuk-FuO61iBjis7zKHI-38vCpBWxWwT3g3oBf6cQYmLfxCwi_jegHjkfS-WmLC-OdhvMuDr2AKeM0sPi3d",
    alt: "Amber glass tincture bottle on a stone slab with fresh herbs",
  },
  {
    name: "Restoration Blend",
    subtitle: "Nighttime Recovery",
    price: "$55",
    badge: null,
    accent: "neutral" as const,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA_r8anJ3ARqrkrH2mBJCyjDSo6S0t9CrvDO6c7-wydgwGLeKdda0CTUN2BiGX7mrLNIHYynSyYJzpdlkjM1FTd-W7tO9DPfB15JK-ZR_i7MdVJv84Q522f8rNuz6ChdIyVuhi93WJnqyP-V9LM2amMiNFYahySWgC5O7kw8oz71OqSF8wdl3dBdhVZbbAAikSfioWIr04j6fgqYBZiwf3Tg_1-EYTyW_rqT2OSo17lJKcPcnBcONjvri_Gr67eNk4hVDMZoTQ5_zMM",
    alt: "Matte white jar of herbal supplements on light wood",
  },
  {
    name: "Botanical Immunity",
    subtitle: "Daily Defense",
    price: "$42",
    badge: null,
    accent: "neutral" as const,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCyqCEpODa1-nXXhaRzWtucJTq9YoH5r5Hf1Jz1-SEmWVENjrKjKHceD-F0w04wgzDfDuNmLg9y8PtvRiioYE5TEkhAE4ar1cCGpp52b2ktTAlxO0KCJuZZPan94lVN0SjHhyiIKMA7Oxco2Ywfm2_wApK-BWyzV52baN6p1gARSps7UEMTNZuTrhEyS1j7mP_d7WbtvXkMMDtupmHg3GGXdnzXGY4EcZwNPBglDzz8KcSoPdbKADyPaehUDdkqpdfw6lXV0iIYTWcZ",
    alt: "Amber jar of natural supplements with elderberries and echinacea",
  },
];

export function MostLoved() {
  return (
    <section className="py-16 md:py-24 bg-surface-container-low md:bg-surface">
      <div className="max-w-7xl mx-auto md:px-8">
        <div className="mb-8 md:mb-12 px-6 md:px-0 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
          <div>
            <h2 className="font-headline text-3xl md:text-4xl italic md:not-italic font-semibold text-primary">
              Most Loved
            </h2>
            <p className="font-body text-sm md:text-lg text-on-surface-variant mt-1 md:mt-2">
              Our community&apos;s favorite wellness essentials.
            </p>
          </div>
          <a
            href="#"
            className="hidden md:inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors"
          >
            Shop Best Sellers
            <Icon name="arrow_forward" className="ml-1 text-sm" />
          </a>
        </div>

        <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible hide-scrollbar gap-4 md:gap-8 pb-8 md:pb-0 px-6 md:px-0 snap-x md:snap-none snap-mandatory">
          {PRODUCTS.map((p) => (
            <article
              key={p.name}
              className="group relative min-w-[260px] md:min-w-0 md:w-auto snap-start cursor-pointer"
            >
              <div className="bg-surface-container-lowest md:bg-surface-container-low rounded-2xl md:rounded-3xl overflow-hidden md:aspect-[4/5] relative md:mb-6 shadow-[0_8px_30px_rgb(51,79,43,0.04)] md:shadow-none">
                {p.badge ? (
                  <div className="absolute top-3 md:top-4 left-3 md:left-4 z-10 bg-tertiary-container text-on-tertiary-container text-[10px] md:text-xs uppercase tracking-widest md:tracking-normal px-2 md:px-4 py-1 md:py-2 rounded-full font-bold shadow-sm">
                    {p.badge}
                  </div>
                ) : null}
                <div className="h-48 md:h-full w-full bg-surface-container overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Mobile meta inside card */}
                <div className="p-5 md:hidden">
                  <h3 className="font-label text-lg font-bold text-on-surface mb-1">
                    {p.name}
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant mb-4">
                    {p.subtitle}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="font-headline font-semibold text-lg text-primary">
                      {p.price}
                    </span>
                    <button
                      type="button"
                      aria-label={`Add ${p.name} to cart`}
                      className={
                        p.accent === "secondary"
                          ? "w-8 h-8 rounded-full bg-secondary-container text-on-secondary flex items-center justify-center"
                          : "w-8 h-8 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center"
                      }
                    >
                      <Icon name="add" filled className="text-sm" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Desktop meta below card */}
              <div className="hidden md:flex justify-between items-start">
                <div>
                  <h3 className="font-headline text-2xl text-primary font-medium">
                    {p.name}
                  </h3>
                  <p className="font-body text-base text-on-surface-variant mt-1">
                    {p.subtitle}
                  </p>
                </div>
                <span className="font-body font-bold text-primary text-xl">
                  {p.price}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
