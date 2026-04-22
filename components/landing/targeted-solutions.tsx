import { Icon } from "./icon";

const SOLUTIONS = [
  {
    label: "Energy & Focus",
    icon: "bolt",
    iconBg: "bg-primary/10 md:bg-primary-container/20",
    iconColor: "text-primary",
    hoverBg: "md:group-hover:bg-primary",
    hoverColor: "md:group-hover:text-on-primary",
  },
  {
    label: "Better Sleep",
    icon: "bedtime",
    iconBg: "bg-tertiary/10 md:bg-tertiary-container/20",
    iconColor: "text-tertiary",
    hoverBg: "md:group-hover:bg-tertiary",
    hoverColor: "md:group-hover:text-on-tertiary",
  },
  {
    label: "Gut Health",
    icon: "restaurant",
    iconBg: "bg-secondary/10 md:bg-secondary-container/20",
    iconColor: "text-secondary",
    hoverBg: "md:group-hover:bg-secondary",
    hoverColor: "md:group-hover:text-on-secondary",
  },
];

export function TargetedSolutions() {
  return (
    <section className="py-16 md:py-24 bg-surface md:bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-10 md:mb-16 max-w-2xl md:mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl italic md:not-italic font-semibold text-primary mb-3 md:mb-4">
            Targeted Solutions
          </h2>
          <p className="font-body text-base md:text-lg text-on-surface-variant max-w-[280px] md:max-w-none mx-auto">
            Discover botanical formulas designed for specific wellness needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 gap-4 md:gap-6">
          {SOLUTIONS.map((s) => (
            <a
              key={s.label}
              href="#"
              className="group bg-surface-container-low md:bg-surface rounded-2xl md:rounded-3xl p-6 md:p-10 flex flex-col items-center text-center sm:aspect-square md:aspect-auto justify-center transition-all active:scale-95 md:active:scale-100 md:hover:-translate-y-2 md:shadow-sm md:hover:shadow-md"
            >
              <div
                className={`w-12 h-12 md:w-16 md:h-16 rounded-full ${s.iconBg} ${s.hoverBg} flex items-center justify-center mb-4 md:mb-6 ${s.iconColor} ${s.hoverColor} transition-colors`}
              >
                <Icon
                  name={s.icon}
                  filled
                  className="text-2xl md:text-3xl md:[font-variation-settings:'FILL'_0] md:group-hover:[font-variation-settings:'FILL'_1]"
                />
              </div>
              <h3 className="font-label md:font-headline text-base md:text-2xl font-bold md:font-medium text-on-surface md:text-primary">
                {s.label}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
