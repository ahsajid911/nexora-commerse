import { Router, type Router as ExpressRouter } from "express";

import { handleGetProduct, handleListProducts } from "./products.controller.js";

const router: ExpressRouter = Router();

router.get("/", handleListProducts);
router.get("/:slug", handleGetProduct);

export { router as productsRouter };
