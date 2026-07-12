"use client";

import { useCallback, useEffect, useState } from "react";

import { Button, Drawer } from "@nexora/ui";
import { formatPrice } from "../../lib/api";

interface CartItem {
  _id: string;
  productId: string;
  variantSku: string;
  quantity: number;
  name: string;
  pricePence: number;
  imageUrl: string;
  variantLabel: string;
}

interface CartData {
  items: CartItem[];
  totalPence: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const [cart, setCart] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    try {
      const res = await fetch("/api/v1/cart");
      if (res.ok) {
        const data = (await res.json()) as CartData;
        setCart(data);
      }
    } catch {
      // Silently fail - cart will show empty
    }
  }, []);

  useEffect(() => {
    if (open) {
      setLoading(true);
      fetchCart().finally(() => setLoading(false));
    }
  }, [open, fetchCart]);

  const updateQuantity = async (itemId: string, quantity: number) => {
    try {
      const res = await fetch(`/api/v1/cart/items/${itemId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      if (res.ok) {
        const data = (await res.json()) as CartData;
        setCart(data);
      }
    } catch {
      // Handle error
    }
  };

  const removeItem = async (itemId: string) => {
    try {
      const res = await fetch(`/api/v1/cart/items/${itemId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        const data = (await res.json()) as CartData;
        setCart(data);
      }
    } catch {
      // Handle error
    }
  };

  return (
    <Drawer open={open} onClose={onClose} title="Shopping Cart">
      <div className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="animate-pulse flex gap-4">
                  <div className="w-20 h-20 bg-bg rounded" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-bg rounded w-3/4" />
                    <div className="h-3 bg-bg rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : !cart || cart.items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-ink-muted">Your cart is empty.</p>
              <Button variant="outline" className="mt-4" onClick={onClose}>
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map((item) => (
                <div key={item._id} className="flex gap-4 border-b border-border pb-4">
                  <div className="w-20 h-20 bg-bg rounded-md flex-shrink-0 overflow-hidden">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-ink-muted">
                        {item.name}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-ink truncate">{item.name}</h3>
                    <p className="text-xs text-ink-muted mt-0.5">{item.variantLabel}</p>
                    <p className="text-sm font-semibold text-ink mt-1">
                      {formatPrice(item.pricePence)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-7 h-7 rounded border border-border text-ink hover:bg-bg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                      >
                        −
                      </button>
                      <span className="text-sm w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="w-7 h-7 rounded border border-border text-ink hover:bg-bg flex items-center justify-center"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item._id)}
                        className="ml-auto text-xs text-ink-muted hover:text-error"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart && cart.items.length > 0 && (
          <div className="border-t border-border pt-4 mt-4 space-y-4">
            <div className="flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>{formatPrice(cart.totalPence)}</span>
            </div>
            <a href="/checkout">
              <Button className="w-full">Proceed to Checkout</Button>
            </a>
          </div>
        )}
      </div>
    </Drawer>
  );
}
