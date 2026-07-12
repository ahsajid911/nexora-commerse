import { Router, type Router as ExpressRouter } from "express";

import { authMiddleware } from "../auth/auth.controller.js";
import { adminMiddleware } from "./admin.middleware.js";
import {
  handleAdminCreateProduct,
  handleAdminDeleteProduct,
  handleAdminGetProduct,
  handleAdminGetStats,
  handleAdminListProducts,
  handleAdminUpdateProduct,
} from "./admin-products.controller.js";
import {
  handleAdminGetOrder,
  handleAdminGetOrderStats,
  handleAdminListOrders,
  handleAdminUpdateOrderStatus,
} from "./admin-orders.controller.js";

const router: ExpressRouter = Router();

// All admin routes require auth + admin role
router.use(authMiddleware, adminMiddleware);

// Products
router.get("/products", handleAdminListProducts);
router.get("/products/:id", handleAdminGetProduct);
router.post("/products", handleAdminCreateProduct);
router.put("/products/:id", handleAdminUpdateProduct);
router.delete("/products/:id", handleAdminDeleteProduct);

// Orders
router.get("/orders", handleAdminListOrders);
router.get("/orders/:id", handleAdminGetOrder);
router.patch("/orders/:id/status", handleAdminUpdateOrderStatus);

// Stats
router.get("/stats/products", handleAdminGetStats);
router.get("/stats/orders", handleAdminGetOrderStats);

export { router as adminRouter };
