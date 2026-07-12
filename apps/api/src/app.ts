import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import mongoose from "mongoose";
import morgan from "morgan";

import { redis } from "./lib/redis.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { getMetrics, metricsMiddleware } from "./middleware/metrics.js";
import { apiRateLimit, authRateLimit, chatRateLimit } from "./middleware/rateLimit.js";
import { securityHeaders } from "./middleware/security.js";
import { sanitizeInput, validateContentLength, MAX_BODY_SIZE } from "./middleware/validation.js";
import { adminRouter } from "./modules/admin/admin.routes.js";
import { assistantRouter } from "./modules/assistant/assistant.routes.js";
import { authMiddleware } from "./modules/auth/auth.controller.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { cartRouter } from "./modules/cart/cart.routes.js";
import { categoriesRouter } from "./modules/categories/categories.routes.js";
import { cmsRouter } from "./modules/cms/cms.routes.js";
import { ordersRouter } from "./modules/orders/orders.routes.js";
import { productsRouter } from "./modules/products/products.routes.js";
import { usersRouter } from "./modules/users/users.routes.js";

const app: express.Express = express();

// Security middleware
app.use(helmet());
app.use(securityHeaders);
app.use(cors({ origin: process.env["FRONTEND_URL"] ?? "http://localhost:3000", credentials: true }));

// Parsing middleware
app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));
app.use(sanitizeInput);
app.use(validateContentLength(MAX_BODY_SIZE));

// Logging and metrics
app.use(morgan("combined"));
app.use(metricsMiddleware);

// Health check
app.get("/api/v1/health", async (_req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? "connected" : "disconnected";
  const redisStatus = redis.status === "ready" ? "connected" : "disconnected";

  res.json({
    status: "ok",
    db: dbStatus,
    redis: redisStatus,
  });
});

// Metrics endpoint (internal use only)
app.get("/api/v1/metrics", (_req, res) => {
  res.json(getMetrics());
});

// Rate-limited routes
app.use("/api/v1/auth", authRateLimit, authRouter);
app.use("/api/v1/admin", apiRateLimit, adminRouter);
app.use("/api/v1/assistant", chatRateLimit, assistantRouter);
app.use("/api/v1/cart", apiRateLimit, authMiddleware, cartRouter);
app.use("/api/v1/categories", apiRateLimit, categoriesRouter);
app.use("/api/v1/cms", apiRateLimit, cmsRouter);
app.use("/api/v1/orders", apiRateLimit, authMiddleware, ordersRouter);
app.use("/api/v1/products", apiRateLimit, productsRouter);
app.use("/api/v1/users", apiRateLimit, authMiddleware, usersRouter);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export { app };
