"use client";

import Link from "next/link";

const adminLinks = [
  { href: "/admin/products", label: "Products", description: "Manage product catalogue" },
  { href: "/admin/orders", label: "Orders", description: "View and manage orders" },
  { href: "/admin/pages", label: "Pages", description: "Build landing and collection pages" },
  { href: "/admin/blog", label: "Blog", description: "Write and publish articles" },
];

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-display font-semibold text-ink">Admin Dashboard</h1>
      <p className="mt-2 text-ink-muted">Manage your store, products, and orders.</p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {adminLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block p-6 border border-border rounded-lg hover:border-border-strong transition-colors"
          >
            <h2 className="text-xl font-semibold text-ink">{link.label}</h2>
            <p className="mt-2 text-ink-muted">{link.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
