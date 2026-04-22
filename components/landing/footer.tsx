import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icon } from "./icon";

const EXPLORE = ["Shop All", "Our Story", "Journal"];
const CARE = [
  "Privacy Policy",
  "Terms of Service",
  "Shipping & Returns",
  "Contact Us",
  "Wholesale",
];

export function SiteFooter() {
  return (
    <footer className="bg-surface-container-low text-on-surface rounded-t-[40px] mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex flex-col space-y-6">
          <span className="font-headline text-xl font-semibold italic text-primary">
            Nutriboost
          </span>
          <p className="text-on-surface-variant">
            Rooted in Science, Grown by Nature. Elevating your daily wellness
            with premium botanicals.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              aria-label="Instagram"
              className="text-on-surface-variant hover:text-primary transition-colors"
            >
              <Icon name="camera_alt" />
            </a>
            <a
              href="#"
              aria-label="Email"
              className="text-on-surface-variant hover:text-primary transition-colors"
            >
              <Icon name="mail" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-headline text-lg font-semibold mb-6 text-on-surface">
            Explore
          </h4>
          <ul className="space-y-4">
            {EXPLORE.map((item, i) => (
              <li key={item}>
                <a
                  href="#"
                  className={
                    i === 0
                      ? "text-primary font-semibold hover:underline underline-offset-4"
                      : "text-on-surface-variant hover:text-primary hover:underline underline-offset-4"
                  }
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-headline text-lg font-semibold mb-6 text-on-surface">
            Customer Care
          </h4>
          <ul className="space-y-4">
            {CARE.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-on-surface-variant hover:text-primary hover:underline underline-offset-4"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col space-y-6">
          <h4 className="font-headline text-lg font-semibold text-on-surface">
            Join Our Community
          </h4>
          <p className="text-on-surface-variant">
            Subscribe for wellness tips and exclusive early access to new
            products.
          </p>
          <form className="flex flex-col gap-3">
            <Input type="email" placeholder="Your email address" />
            <Button type="submit" size="default" className="rounded-lg">
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 pb-24 md:pb-8 pt-4 text-center border-t border-outline-variant/20 mt-8">
        <p className="text-on-surface-variant text-sm">
          © 2024 Nutriboost. Rooted in Science, Grown by Nature.
        </p>
      </div>
    </footer>
  );
}
