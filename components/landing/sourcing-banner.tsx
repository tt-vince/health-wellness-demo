import { Icon } from "./icon";

export function SourcingBanner() {
  return (
    <section className="md:hidden py-12 px-6 bg-surface-container-high relative overflow-hidden">
      <Icon
        name="energy_savings_leaf"
        className="absolute -right-10 -bottom-10 text-[180px] text-surface-tint opacity-5 rotate-[-15deg] pointer-events-none"
      />
      <div className="relative z-10 text-center">
        <Icon
          name="globe"
          filled
          className="text-tertiary text-4xl mb-4"
        />
        <h2 className="font-headline text-2xl italic font-semibold text-primary mb-4">
          Our Sourcing Promise
        </h2>
        <p className="font-body text-base text-on-surface-variant mb-6 leading-relaxed">
          We travel the world to find the most potent, ethically harvested
          botanicals, ensuring fair trade practices at every step.
        </p>
        <a
          href="#"
          className="inline-block border border-outline-variant rounded-full px-6 py-3 font-label text-sm font-bold text-on-surface uppercase tracking-wider hover:bg-surface-container-highest transition-colors"
        >
          Read Our Story
        </a>
      </div>
    </section>
  );
}
