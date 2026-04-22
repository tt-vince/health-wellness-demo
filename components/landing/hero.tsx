import { Icon } from "./icon";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDmm-C2Ue_5imEPhUChNLt-nvH8da0ldvqyen8V9ZRT5sJnMXGMX4SeM28xpABxcrYbJrjdFMVp6qeyB87H20FRam3PHPiKb-Y4t5iy299yIwel863hkXysNGXedbdlnJ7230Qmwo-F4bJQdePT4bdma-wCfocKmIjHyQtTZppRKeLZjyteWs-K3vbw5wba_y6q5NiH_5L7OR-j7erwAg283iuXnS89ORbauWRLRrlTISaubtyzpyj8dovTQ_FR2rQr5mtneQI9Bnj4";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden min-h-[751px] md:min-h-[870px] flex flex-col justify-end md:justify-center pb-12 md:pb-0 px-6 md:px-0 bg-surface-container-low">
      {/* Background image */}
      <img
        src={HERO_IMAGE}
        alt="Close-up of lush green tropical botanical leaves in soft morning light"
        className="absolute inset-0 w-full h-full object-cover object-center z-0 md:opacity-80 md:mix-blend-multiply"
      />
      {/* Mobile gradient overlay for readability */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-surface via-surface/60 to-transparent md:hidden" />

      {/* Content */}
      <div className="relative z-20 w-full md:max-w-7xl md:mx-auto md:px-8 pt-20 md:pt-0">
        <div className="md:max-w-2xl md:glass-panel md:p-10 md:rounded-2xl md:ambient-shadow">
          <span className="inline-block py-1 px-3 md:px-4 md:py-1.5 rounded-full bg-surface-container-highest md:bg-tertiary-container/20 text-on-surface-variant md:text-tertiary font-label text-xs md:text-sm uppercase md:normal-case tracking-widest md:tracking-wide font-bold md:font-semibold mb-4 md:mb-6">
            Nature-Powered Wellness
          </span>
          <h1 className="font-headline text-5xl md:text-7xl font-bold md:font-semibold text-on-surface leading-tight md:leading-[1.1] mb-4 md:mb-6 tracking-tight drop-shadow-sm md:drop-shadow-none">
            Rooted in Science,
            <br />
            <span className="italic text-primary">Grown by Nature.</span>
          </h1>
          <p className="font-body text-base md:text-lg text-on-surface-variant mb-8 leading-relaxed max-w-[280px] md:max-w-lg">
            Elevate your daily vitality with premium, lab-tested botanical
            supplements designed to restore balance and nourish your body from
            within.
          </p>
          <a
            href="#"
            className="btn-signature text-on-primary inline-flex w-full md:w-auto py-4 md:py-4 px-0 md:px-8 rounded-xl md:rounded-full font-label font-bold md:font-medium tracking-wide md:text-lg shadow-lg shadow-primary/20 items-center justify-center gap-2 active:scale-[0.98] transition-transform hover:opacity-95"
          >
            Shop All Solutions
            <Icon name="arrow_forward" className="text-sm md:text-base" />
          </a>
        </div>
      </div>
    </section>
  );
}
