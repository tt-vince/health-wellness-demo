import { Icon } from "./icon";

const BENTO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDgruurInaC6Tvvyi2NHX18DVxxVm2JZh-4tnTbx6S_f9rQ8YchmtoyEiZtfHzkbB_V9NkeR6s12DeChSpWy-TbXJwtAiXPtRb7jOqnumTRjulkWpSsdwNn5ZaIMcSVj3wz_y7VuETCG1LOJy60PoFMczpYxwRq__ZTNHjNi6f4e-bgo4RSj47BmHHeiXLeCHC5czm_k2Sp0lfbRkMBzJ7VlLVTV9dUQWKDvs7HQTyD38IeKi2ElGUkqTeL_ZQV9wGdg5JcIxE8pw9t";

export function CleanByDesign() {
  return (
    <>
      {/* Mobile: green section with stacked cards */}
      <section className="md:hidden py-16 bg-primary text-on-primary">
        <div className="px-6 mb-10">
          <h2 className="font-headline text-3xl italic font-semibold mb-3">
            Clean By Design
          </h2>
          <p className="font-body text-base text-primary-fixed-dim max-w-[280px]">
            Uncompromising quality standards for your peace of mind. Every
            product is crafted with intention and transparency.
          </p>
        </div>
        <div className="px-6 space-y-4">
          {[
            {
              icon: "grass",
              title: "100% Plant-Based",
              body: "Sourced exclusively from organic, sustainable farms. We harness the raw power of nature without any synthetic additives or fillers.",
            },
            {
              icon: "science",
              title: "Lab Tested",
              body: "Triple-tested for purity, potency, and safety by independent third-party laboratories.",
            },
            {
              icon: "verified",
              title: "Non-GMO",
              body: "Completely free from genetically modified organisms, preserving the integrity of our ingredients.",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="bg-primary-container rounded-2xl p-6 flex items-start gap-4"
            >
              <div className="mt-1 text-primary-fixed">
                <Icon name={c.icon} filled />
              </div>
              <div>
                <h3 className="font-label text-lg font-bold mb-1">
                  {c.title}
                </h3>
                <p className="font-body text-sm text-primary-fixed-dim">
                  {c.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Desktop: bento grid */}
      <section className="hidden md:block py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-headline text-4xl md:text-5xl font-semibold text-on-surface mb-6">
              Clean By Design
            </h2>
            <p className="font-body text-lg text-on-surface-variant">
              Uncompromising quality standards for your peace of mind. Every
              product is crafted with intention and transparency.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Large: 100% Plant-Based */}
            <div className="col-span-2 bg-surface-container-low rounded-3xl p-8 relative overflow-hidden group">
              <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-20 group-hover:opacity-30 transition-opacity">
                <img
                  src={BENTO_IMAGE}
                  alt="Overlapping green eucalyptus leaves"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 max-w-md">
                <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mb-6">
                  <Icon name="eco" />
                </div>
                <h3 className="font-headline text-3xl font-semibold mb-4 text-on-surface">
                  100% Plant-Based
                </h3>
                <p className="text-on-surface-variant text-lg">
                  Sourced exclusively from organic, sustainable farms. We
                  harness the raw power of nature without any synthetic
                  additives or fillers.
                </p>
              </div>
            </div>

            {/* Small: Lab Tested */}
            <div className="bg-surface-container-low rounded-3xl p-8 flex flex-col justify-between">
              <div className="w-12 h-12 rounded-full bg-tertiary-container/20 text-tertiary flex items-center justify-center mb-6">
                <Icon name="science" />
              </div>
              <div>
                <h3 className="font-headline text-2xl font-semibold mb-3 text-on-surface">
                  Lab Tested
                </h3>
                <p className="text-on-surface-variant">
                  Triple-tested for purity, potency, and safety by independent
                  third-party laboratories.
                </p>
              </div>
            </div>

            {/* Small: Non-GMO */}
            <div className="bg-surface-container-low rounded-3xl p-8 flex flex-col justify-between">
              <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mb-6">
                <Icon name="verified" />
              </div>
              <div>
                <h3 className="font-headline text-2xl font-semibold mb-3 text-on-surface">
                  Non-GMO
                </h3>
                <p className="text-on-surface-variant">
                  Completely free from genetically modified organisms,
                  preserving the integrity of our ingredients.
                </p>
              </div>
            </div>

            {/* Medium: Sourcing Promise */}
            <div className="col-span-2 signature-gradient text-on-primary rounded-3xl p-8 flex items-center justify-between">
              <div className="max-w-lg">
                <h3 className="font-headline text-3xl font-semibold mb-4 text-on-primary">
                  Our Sourcing Promise
                </h3>
                <p className="text-on-primary/80 text-lg">
                  We travel the world to find the most potent, ethically
                  harvested botanicals, ensuring fair trade practices at every
                  step.
                </p>
              </div>
              <div className="hidden md:block w-32 h-32 opacity-50 shrink-0">
                <Icon name="public" className="text-[120px]" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
