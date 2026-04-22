import { Icon } from "./icon";

const TABS = [
  { label: "Rituals", icon: "spa" },
  { label: "Journal", icon: "auto_stories" },
  { label: "Account", icon: "person" },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pt-3 pb-8 bg-surface-container rounded-t-[32px] shadow-[0_-10px_40px_rgba(51,79,43,0.06)] md:hidden">
      {/* Active tab: Shop */}
      <a
        href="#"
        className="flex flex-col items-center justify-center text-primary"
      >
        <span className="flex items-center justify-center bg-primary text-on-primary rounded-full w-12 h-12 scale-95 transition-transform">
          <Icon name="eco" filled className="text-xl" />
        </span>
        <span className="sr-only">Shop</span>
      </a>
      {TABS.map((t) => (
        <a
          key={t.label}
          href="#"
          className="flex flex-col items-center justify-center text-primary/60 hover:text-primary transition-colors"
        >
          <Icon name={t.icon} className="text-2xl mb-1" />
          <span className="font-label text-[10px] uppercase tracking-widest font-bold">
            {t.label}
          </span>
        </a>
      ))}
    </nav>
  );
}
