import Link from "next/link";

import { Button } from "@nexora/ui";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ sessionId?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center mb-6">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          className="text-success"
          aria-hidden="true"
        >
          <path
            d="M8 16L14 22L24 10"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h1 className="text-3xl font-display font-semibold text-ink">Order Confirmed</h1>
      <p className="mt-4 text-ink-muted max-w-md mx-auto">
        Thank you for your order. You&apos;ll receive a confirmation email shortly with
        your order details and tracking information.
      </p>
      {params.sessionId && (
        <p className="mt-2 text-sm text-ink-muted">
          Order reference: {params.sessionId.slice(0, 20)}...
        </p>
      )}
      <div className="mt-8 flex justify-center gap-4">
        <Link href="/shop">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    </div>
  );
}
