import Stripe from "stripe";

import { Cart } from "../cart/models/Cart.js";
import { Order } from "./models/Order.js";

const stripe = new Stripe(process.env["STRIPE_SECRET_KEY"] ?? "");

const SUCCESS_URL = process.env["STRIPE_SUCCESS_URL"] ?? "http://localhost:3000/checkout/success";
const CANCEL_URL = process.env["STRIPE_CANCEL_URL"] ?? "http://localhost:3000/checkout";

interface CheckoutInput {
  userId: string;
  shippingAddress: {
    name: string;
    line1: string;
    line2?: string;
    city: string;
    postcode: string;
    country: string;
  };
}

export async function createCheckoutSession(
  input: CheckoutInput,
): Promise<{ sessionId: string }> {
  const cart = await Cart.findOne({ userId: input.userId });
  if (!cart || cart.items.length === 0) {
    throw new Error("Cart is empty");
  }

  const { default: mongoose } = await import("mongoose");

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

  for (const item of cart.items) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const product = await (mongoose.model("Product") as any).findById(item.productId).lean();
    if (!product) continue;

    const variant = product.variants.find(
      (v: { sku: string }) => v.sku === item.variantSku,
    );
    if (!variant) continue;

    lineItems.push({
      price_data: {
        currency: "gbp",
        product_data: {
          name: product.name,
          description: variant.label,
        },
        unit_amount: product.pricePence + variant.priceModifierPence,
      },
      quantity: item.quantity,
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    success_url: `${SUCCESS_URL}?sessionId={CHECKOUT_SESSION_ID}`,
    cancel_url: CANCEL_URL,
    metadata: {
      userId: input.userId,
    },
  });

  return { sessionId: session.id };
}

export async function handleWebhook(
  event: Stripe.Event,
): Promise<void> {
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const userId = session.metadata?.["userId"];
    if (!userId) return;

    const cart = await Cart.findOne({ userId });
    if (!cart || cart.items.length === 0) return;

    const { default: mongoose } = await import("mongoose");

    const orderItems = [];
    let totalPence = 0;

    for (const item of cart.items) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const product = await (mongoose.model("Product") as any).findById(item.productId).lean();
      if (!product) continue;

      const variant = product.variants.find(
        (v: { sku: string }) => v.sku === item.variantSku,
      );
      if (!variant) continue;

      const itemPrice = product.pricePence + variant.priceModifierPence;
      orderItems.push({
        productId: item.productId,
        variantSku: item.variantSku,
        name: product.name,
        quantity: item.quantity,
        pricePence: itemPrice,
      });

      totalPence += itemPrice * item.quantity;

      // Decrement stock
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (mongoose.model("Product") as any).updateOne(
        { _id: item.productId, "variants.sku": item.variantSku },
        { $inc: { "variants.$.stock": -item.quantity } },
      );
    }

    // Create order
    await Order.create({
      userId,
      items: orderItems,
      totalPence,
      status: "confirmed",
      stripeSessionId: session.id,
      stripePaymentIntentId: session.payment_intent as string,
      shippingAddress: {
        name: "Customer",
        line1: "Address",
        city: "London",
        postcode: "SW1A 1AA",
        country: "GB",
      },
    });

    // Clear cart
    await Cart.deleteOne({ userId });
  }
}
