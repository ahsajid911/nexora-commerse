import { Router, type Router as ExpressRouter } from "express";

import { handleCreateCheckout, handleStripeWebhook } from "./checkout.controller.js";

const router: ExpressRouter = Router();

router.post("/checkout", handleCreateCheckout);
router.post("/webhook", handleStripeWebhook);

export { router as ordersRouter };
