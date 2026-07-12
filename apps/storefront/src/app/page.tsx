import { Button } from "@nexora/ui";
import Link from "next/link";

const featuredCollections = [
  {
    name: "Living Room",
    href: "/shop?room=living",
    description: "Sofas, armchairs, and tables for everyday comfort.",
  },
  {
    name: "Dining",
    href: "/shop?room=dining",
    description: "Tables and chairs that bring people together.",
  },
  {
    name: "Bedroom",
    href: "/shop?room=bedroom",
    description: "Beds, wardrobes, and bedside essentials.",
  },
  {
    name: "Office",
    href: "/shop?room=office",
    description: "Desks and chairs for focused work.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-ink tracking-tight leading-[1.1]">
              Furniture for
              <br />
              considered living
            </h1>
            <p className="mt-6 text-lg text-ink-muted max-w-lg leading-relaxed">
              Premium pieces crafted to last. Built from sustainable materials,
              designed to elevate your space for years to come.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/shop">
                <Button size="lg">Shop Collection</Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg">
                  Our Story
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* Hero image placeholder */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-bg via-bg to-border/30" />
      </section>

      {/* Featured Collections */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-ink tracking-tight">
              Shop by Room
            </h2>
            <p className="mt-3 text-ink-muted">
              Find the perfect piece for every corner of your home.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCollections.map((collection) => (
              <Link
                key={collection.name}
                href={collection.href}
                className="group block rounded-lg border border-border bg-surface overflow-hidden hover:border-border-strong transition-colors"
              >
                <div className="aspect-[4/3] bg-bg flex items-center justify-center">
                  <span className="text-sm text-ink-muted">{collection.name}</span>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-display font-semibold text-ink group-hover:text-primary transition-colors">
                    {collection.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{collection.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Block */}
      <section className="py-16 sm:py-24 bg-surface border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/3] bg-bg rounded-lg flex items-center justify-center">
              <span className="text-sm text-ink-muted">Editorial Image</span>
            </div>
            <div>
              <span className="text-sm font-medium text-accent uppercase tracking-wider">
                Our Philosophy
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-display font-semibold text-ink tracking-tight leading-tight">
                Built to last,
                <br />
                designed to inspire
              </h2>
              <p className="mt-4 text-ink-muted leading-relaxed">
                Every piece in our collection is chosen for its craftsmanship,
                sustainability, and timeless design. We work with artisans who
                share our commitment to quality over quantity.
              </p>
              <div className="mt-8">
                <Link href="/about">
                  <Button variant="outline">Learn More</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-display font-semibold text-ink tracking-tight">
            Stay in the loop
          </h2>
          <p className="mt-3 text-ink-muted max-w-md mx-auto">
            New arrivals, design inspiration, and exclusive offers — delivered
            to your inbox.
          </p>
          <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 h-11 px-4 rounded-md border border-border bg-surface text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1"
              aria-label="Email address"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </section>
    </>
  );
}
