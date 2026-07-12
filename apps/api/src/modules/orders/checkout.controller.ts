import type { Request, Response } from "express";

import { createCheckoutSession, handleWebhook } from "./checkout.service.js";

export async function handleCreateCheckout(req: Request, res: Response): Promise<void> {
  const userId = (req as unknown as { userId?: string }).userId;

  if (!userId) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  const { shippingAddress } = req.body;

  if (!shippingAddress?.name || !shippingAddress?.line1 || !shippingAddress?.city || !shippingAddress?.postcode) {
    res.status(400).json({ error: "Shipping address is required" });
    return;
  }

  try {
    const { sessionId } = await createCheckoutSession({ userId, shippingAddress });
    res.json({ sessionId });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Checkout failed";
    res.status(400).json({ error: message });
  }
}

export async function handleStripeWebhook(req: Request, res: Response): Promise<void> {
  const sig = req.headers["stripe-signature"] as string;
  const endpointSecret = process.env["STRIPE_WEBHOOK_SECRET"];

  if (!endpointSecret) {
    res.status(500).json({ error: "Stripe webhook secret not configured" });
    return;
  }

  try {
    const Stripe = (await import("stripe")).default;
    const stripeClient = new Stripe(process.env["STRIPE_SECRET_KEY"] ?? "");

    const event = stripeClient.webhooks.constructEvent(req.body, sig, endpointSecret);
    await handleWebhook(event);
    res.json({ received: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Webhook error";
    res.status(400).json({ error: message });
  }
}
