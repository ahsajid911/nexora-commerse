"use client";

import Link from "next/link";

import { useAuth } from "../../lib/auth";

const accountLinks = [
  { href: "/account/orders", label: "Order History", description: "View your past orders" },
  { href: "/account/addresses", label: "Saved Addresses", description: "Manage delivery addresses" },
  { href: "/account/wishlist", label: "Wishlist", description: "Items you've saved" },
];

export default function AccountPage() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-bg rounded w-1/3" />
          <div className="h-32 bg-bg rounded" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <h1 className="text-2xl font-display font-semibold text-ink">My Account</h1>
        <p className="mt-4 text-ink-muted">Please sign in to access your account.</p>
        <Link href="/auth/login">
          <button className="mt-4 px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-hover">
            Sign In
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-display font-semibold text-ink">My Account</h1>

      <div className="mt-8 p-6 border border-border rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-medium text-ink">{user.name}</p>
            <p className="text-sm text-ink-muted">{user.email}</p>
          </div>
          <button
            onClick={logout}
            className="text-sm text-ink-muted hover:text-error"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {accountLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block p-4 border border-border rounded-lg hover:border-border-strong transition-colors"
          >
            <h3 className="font-medium text-ink">{link.label}</h3>
            <p className="mt-1 text-sm text-ink-muted">{link.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
