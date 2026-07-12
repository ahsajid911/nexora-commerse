"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Button } from "@nexora/ui";
import { formatPrice } from "../../../lib/api";

interface OrderItem {
  name: string;
  quantity: number;
  pricePence: number;
}

interface Order {
  _id: string;
  items: OrderItem[];
  totalPence: number;
  status: string;
  createdAt: string;
  shippingAddress: {
    name: string;
    city: string;
    postcode: string;
  };
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const statusOptions = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("");

  const fetchOrders = async (p: number, status?: string) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(p), limit: "10" });
      if (status) params.set("status", status);

      const res = await fetch(`/api/v1/admin/orders?${params}`, {
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        setOrders(data.data as Order[]);
        setPagination(data.pagination as Pagination);
      }
    } catch {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(page, statusFilter || undefined);
  }, [page, statusFilter]);

  const updateStatus = async (orderId: string, status: string) => {
    await fetch(`/api/v1/admin/orders/${orderId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ status }),
    });
    fetchOrders(page, statusFilter || undefined);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <nav className="text-sm text-ink-muted mb-4" aria-label="Breadcrumb">
        <Link href="/admin" className="hover:text-ink">Admin</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Orders</span>
      </nav>

      <h1 className="text-3xl font-display font-semibold text-ink">Orders</h1>

      {/* Status filter */}
      <div className="mt-4 flex gap-2 flex-wrap">
        <button
          onClick={() => setStatusFilter("")}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
            !statusFilter ? "bg-primary text-white" : "bg-bg text-ink-muted hover:text-ink"
          }`}
        >
          All
        </button>
        {statusOptions.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
              statusFilter === s ? "bg-primary text-white" : "bg-bg text-ink-muted hover:text-ink"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-8 space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-20 bg-bg animate-pulse rounded" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="mt-12 text-center text-ink-muted">No orders found.</div>
      ) : (
        <>
          <div className="mt-8 space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-ink">
                      Order #{order._id.slice(-8).toUpperCase()}
                    </p>
                    <p className="text-sm text-ink-muted">
                      {new Date(order.createdAt).toLocaleDateString("en-GB")} — {order.shippingAddress.name}, {order.shippingAddress.city}
                    </p>
                    <p className="text-sm text-ink mt-1">
                      {order.items.map((item) => `${item.name} × ${item.quantity}`).join(", ")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-ink">{formatPrice(order.totalPence)}</p>
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                      className="mt-2 px-2 py-1 rounded border border-border text-sm text-ink bg-surface"
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>
                          {s.charAt(0).toUpperCase() + s.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {pagination && pagination.totalPages > 1 && (
            <div className="mt-4 flex justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Previous
              </Button>
              <span className="px-4 py-2 text-sm text-ink">
                Page {page} of {pagination.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                disabled={page === pagination.totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
