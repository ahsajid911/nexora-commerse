import Link from "next/link";

const footerLinks = {
  shop: [
    { href: "/shop", label: "All Furniture" },
    { href: "/shop?room=living", label: "Living Room" },
    { href: "/shop?room=bedroom", label: "Bedroom" },
    { href: "/shop?room=dining", label: "Dining" },
    { href: "/shop?room=office", label: "Office" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/sustainability", label: "Sustainability" },
    { href: "/careers", label: "Careers" },
    { href: "/press", label: "Press" },
  ],
  support: [
    { href: "/help", label: "Help Centre" },
    { href: "/delivery", label: "Delivery" },
    { href: "/returns", label: "Returns" },
    { href: "/contact", label: "Contact Us" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-xl font-display font-semibold text-ink tracking-tight">
              Nexora
            </Link>
            <p className="mt-3 text-sm text-ink-muted leading-relaxed">
              Premium furniture for considered living. Crafted to last, designed to inspire.
            </p>
          </div>

          {/* Shop links */}
          <div>
            <h3 className="text-sm font-semibold text-ink uppercase tracking-wider">Shop</h3>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-muted hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="text-sm font-semibold text-ink uppercase tracking-wider">Company</h3>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-muted hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h3 className="text-sm font-semibold text-ink uppercase tracking-wider">Support</h3>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-muted hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-ink-muted">
            &copy; {new Date().getFullYear()} Nexora Commerce. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-sm text-ink-muted hover:text-ink transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-ink-muted hover:text-ink transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
