"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Button } from "@nexora/ui";
import { useAuth } from "../../../lib/auth";

interface Address {
  _id: string;
  label: string;
  name: string;
  line1: string;
  line2?: string;
  city: string;
  postcode: string;
  country: string;
  isDefault: boolean;
}

export default function AddressesPage() {
  const { user, loading: authLoading } = useAuth();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const token = localStorage.getItem("accessToken");
    fetch("/api/v1/users/addresses", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setAddresses(data as Address[]))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading || loading) {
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
        <h1 className="text-2xl font-display font-semibold text-ink">Saved Addresses</h1>
        <p className="mt-4 text-ink-muted">Please sign in to manage your addresses.</p>
        <Link href="/auth/login">
          <Button className="mt-4">Sign In</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <nav className="text-sm text-ink-muted mb-4" aria-label="Breadcrumb">
        <Link href="/account" className="hover:text-ink">Account</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Addresses</span>
      </nav>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-semibold text-ink">Saved Addresses</h1>
        <Button variant="outline" size="sm">Add Address</Button>
      </div>

      {addresses.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-ink-muted">You haven&apos;t saved any addresses yet.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {addresses.map((address) => (
            <div key={address._id} className="border border-border rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-ink">{address.label}</p>
                  <p className="text-sm text-ink-muted mt-1">
                    {address.name}<br />
                    {address.line1}<br />
                    {address.line2 && <>{address.line2}<br /></>}
                    {address.city}, {address.postcode}<br />
                    {address.country}
                  </p>
                </div>
                {address.isDefault && (
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    Default
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
