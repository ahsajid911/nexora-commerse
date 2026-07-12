import { Router, type Router as ExpressRouter } from "express";

import { authMiddleware } from "../auth/auth.controller.js";
import { adminMiddleware } from "../admin/admin.middleware.js";
import {
  handleAdminCreatePage,
  handleAdminDeletePage,
  handleAdminGetPage,
  handleAdminListPages,
  handleAdminUpdatePage,
  handleGetPageBySlug,
} from "./pages.controller.js";
import {
  handleAdminCreatePost,
  handleAdminDeletePost,
  handleAdminGetPost,
  handleAdminListPosts,
  handleAdminUpdatePost,
  handleGetPostBySlug,
  handleListPosts,
} from "./posts.controller.js";

const router: ExpressRouter = Router();

// Public routes
router.get("/pages/:slug", handleGetPageBySlug);
router.get("/posts", handleListPosts);
router.get("/posts/:slug", handleGetPostBySlug);

// Admin routes
router.get("/admin/pages", authMiddleware, adminMiddleware, handleAdminListPages);
router.get("/admin/pages/:id", authMiddleware, adminMiddleware, handleAdminGetPage);
router.post("/admin/pages", authMiddleware, adminMiddleware, handleAdminCreatePage);
router.put("/admin/pages/:id", authMiddleware, adminMiddleware, handleAdminUpdatePage);
router.delete("/admin/pages/:id", authMiddleware, adminMiddleware, handleAdminDeletePage);

router.get("/admin/posts", authMiddleware, adminMiddleware, handleAdminListPosts);
router.get("/admin/posts/:id", authMiddleware, adminMiddleware, handleAdminGetPost);
router.post("/admin/posts", authMiddleware, adminMiddleware, handleAdminCreatePost);
router.put("/admin/posts/:id", authMiddleware, adminMiddleware, handleAdminUpdatePost);
router.delete("/admin/posts/:id", authMiddleware, adminMiddleware, handleAdminDeletePost);

export { router as cmsRouter };
