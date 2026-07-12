import { Router, type Router as ExpressRouter } from "express";

import {
  handleAddAddress,
  handleAddToWishlist,
  handleDeleteAddress,
  handleGetAddresses,
  handleGetWishlist,
  handleRemoveFromWishlist,
} from "./users.controller.js";

const router: ExpressRouter = Router();

router.get("/addresses", handleGetAddresses);
router.post("/addresses", handleAddAddress);
router.delete("/addresses/:addressId", handleDeleteAddress);

router.get("/wishlist", handleGetWishlist);
router.post("/wishlist", handleAddToWishlist);
router.delete("/wishlist/:productId", handleRemoveFromWishlist);

export { router as usersRouter };
