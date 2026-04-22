import { Icon } from "./icon";

const NAV_LINKS = [
  { label: "Shop", active: true },
  { label: "Benefits" },
  { label: "Reviews" },
  { label: "Journal" },
  { label: "Our Story" },
];

export function TopNav() {
  return (
    <header className="fixed md:sticky top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-[0_8px_30px_rgb(51,79,43,0.04)] md:shadow-[0_32px_64px_-12px_rgba(51,79,43,0.06)] bg-gradient-to-b from-surface to-surface/60 md:from-surface/80 md:to-surface/80">
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-6 md:px-8 py-4">
        <div className="flex items-center gap-8">
          <button
            type="button"
            className="md:hidden text-primary/70 hover:text-secondary transition-colors"
            aria-label="Open menu"
          >
            <Icon name="menu" className="text-2xl" />
          </button>
          <a
            href="#"
            className="font-headline text-2xl font-semibold italic text-primary"
          >
            Nutriboost
          </a>
          <nav className="hidden md:flex gap-6 items-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href="#"
                className={
                  link.active
                    ? "font-headline text-lg tracking-tight text-primary border-b border-primary pb-1 hover:text-secondary transition-colors"
                    : "font-headline text-lg tracking-tight text-on-surface-variant font-medium hover:text-secondary transition-colors"
                }
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="hidden md:inline-flex text-on-surface-variant hover:text-primary transition-colors"
            aria-label="Search"
          >
            <Icon name="search" />
          </button>
          <button
            type="button"
            className="text-primary/70 md:text-on-surface-variant hover:text-secondary md:hover:text-primary transition-colors"
            aria-label="Shopping bag"
          >
            <Icon name="shopping_bag" />
          </button>
          <a
            href="#"
            className="hidden md:inline-flex items-center justify-center px-6 py-2.5 btn-signature text-on-primary font-medium rounded-full active:scale-[0.98] transition-transform hover:opacity-90"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}
