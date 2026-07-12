"use client";

import { useState } from "react";

import { Button } from "@nexora/ui";
import { formatPrice } from "../../lib/api";

interface CartItem {
  _id: string;
  name: string;
  variantLabel: string;
  pricePence: number;
  quantity: number;
}

interface CartData {
  items: CartItem[];
  totalPence: number;
}

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    line1: "",
    line2: "",
    city: "",
    postcode: "",
    country: "GB",
  });

  useState(() => {
    fetch("/api/v1/cart")
      .then((res) => res.json())
      .then((data) => setCart(data as CartData))
      .catch(() => {})
      .finally(() => setLoading(false));
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/v1/orders/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shippingAddress: formData }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Checkout failed");
      }

      const { sessionId } = (await res.json()) as { sessionId: string };
      window.location.href = `https://checkout.stripe.com/pay/${sessionId}`;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-bg rounded w-1/3" />
          <div className="h-64 bg-bg rounded" />
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <h1 className="text-2xl font-display font-semibold text-ink">Checkout</h1>
        <p className="mt-4 text-ink-muted">Your cart is empty.</p>
        <a href="/shop">
          <Button className="mt-4">Continue Shopping</Button>
        </a>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-display font-semibold text-ink">Checkout</h1>

      {/* Order Summary */}
      <div className="mt-8 border border-border rounded-lg p-4">
        <h2 className="text-lg font-semibold text-ink mb-4">Order Summary</h2>
        <div className="space-y-3">
          {cart.items.map((item) => (
            <div key={item._id} className="flex justify-between text-sm">
              <span className="text-ink">
                {item.name} ({item.variantLabel}) × {item.quantity}
              </span>
              <span className="text-ink">{formatPrice(item.pricePence * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border flex justify-between font-semibold">
          <span>Total</span>
          <span>{formatPrice(cart.totalPence)}</span>
        </div>
      </div>

      {/* Shipping Form */}
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <h2 className="text-lg font-semibold text-ink">Shipping Address</h2>

        {error && (
          <div className="p-3 rounded-md bg-error/10 text-error text-sm">{error}</div>
        )}

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink mb-1">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full h-10 px-3 rounded-md border border-border bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label htmlFor="line1" className="block text-sm font-medium text-ink mb-1">
            Address Line 1
          </label>
          <input
            id="line1"
            type="text"
            required
            value={formData.line1}
            onChange={(e) => setFormData({ ...formData, line1: e.target.value })}
            className="w-full h-10 px-3 rounded-md border border-border bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label htmlFor="line2" className="block text-sm font-medium text-ink mb-1">
            Address Line 2 (optional)
          </label>
          <input
            id="line2"
            type="text"
            value={formData.line2}
            onChange={(e) => setFormData({ ...formData, line2: e.target.value })}
            className="w-full h-10 px-3 rounded-md border border-border bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-ink mb-1">
              City
            </label>
            <input
              id="city"
              type="text"
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full h-10 px-3 rounded-md border border-border bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label htmlFor="postcode" className="block text-sm font-medium text-ink mb-1">
              Postcode
            </label>
            <input
              id="postcode"
              type="text"
              required
              value={formData.postcode}
              onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
              className="w-full h-10 px-3 rounded-md border border-border bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full" isLoading={submitting}>
          Pay {formatPrice(cart.totalPence)}
        </Button>
      </form>
    </div>
  );
}
