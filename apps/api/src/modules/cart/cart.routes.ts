import { Router, type Router as ExpressRouter } from "express";

import {
  handleAddItem,
  handleGetCart,
  handleRemoveItem,
  handleUpdateItem,
} from "./cart.controller.js";

const router: ExpressRouter = Router();

router.get("/", handleGetCart);
router.post("/items", handleAddItem);
router.patch("/items/:itemId", handleUpdateItem);
router.delete("/items/:itemId", handleRemoveItem);

export { router as cartRouter };
