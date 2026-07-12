"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Button } from "@nexora/ui";
import { formatPrice } from "../../../lib/api";
import { useAuth } from "../../../lib/auth";

interface OrderItem {
  name: string;
  variantSku: string;
  quantity: number;
  pricePence: number;
}

interface Order {
  _id: string;
  items: OrderItem[];
  totalPence: number;
  status: string;
  createdAt: string;
}

const statusColors: Record<string, string> = {
  pending: "bg-warning/10 text-warning",
  confirmed: "bg-success/10 text-success",
  processing: "bg-primary/10 text-primary",
  shipped: "bg-primary/10 text-primary",
  delivered: "bg-success/10 text-success",
  cancelled: "bg-error/10 text-error",
};

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const token = localStorage.getItem("accessToken");
    fetch("/api/v1/orders", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setOrders(data as Order[]))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading || loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-bg rounded w-1/3" />
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 bg-bg rounded" />
          ))}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <h1 className="text-2xl font-display font-semibold text-ink">Order History</h1>
        <p className="mt-4 text-ink-muted">Please sign in to view your orders.</p>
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
        <span className="text-ink">Orders</span>
      </nav>

      <h1 className="text-3xl font-display font-semibold text-ink">Order History</h1>

      {orders.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-ink-muted">You haven&apos;t placed any orders yet.</p>
          <Link href="/shop">
            <Button className="mt-4">Start Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-ink-muted">
                    Order #{order._id.slice(-8).toUpperCase()}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {new Date(order.createdAt).toLocaleDateString("en-GB")}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                    statusColors[order.status] ?? "bg-bg text-ink-muted"
                  }`}
                >
                  {order.status}
                </span>
              </div>
              <div className="mt-3 text-sm text-ink">
                {order.items.map((item, i) => (
                  <span key={i}>
                    {item.name} × {item.quantity}
                    {i < order.items.length - 1 ? ", " : ""}
                  </span>
                ))}
              </div>
              <div className="mt-2 font-semibold text-ink">
                {formatPrice(order.totalPence)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
