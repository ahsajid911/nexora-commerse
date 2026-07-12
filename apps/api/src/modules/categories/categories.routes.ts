import { Router, type Router as ExpressRouter } from "express";

import {
  handleGetCategoryBySlug,
  handleListCategories,
} from "./categories.controller.js";

const router: ExpressRouter = Router();

router.get("/", handleListCategories);
router.get("/:slug", handleGetCategoryBySlug);

export { router as categoriesRouter };
