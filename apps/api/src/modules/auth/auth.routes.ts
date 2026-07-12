import { Router, type Router as ExpressRouter } from "express";

import {
  handleGetMe,
  handleLogin,
  handleLogout,
  handleRefreshToken,
  handleRegister,
} from "./auth.controller.js";

const router: ExpressRouter = Router();

router.post("/register", handleRegister);
router.post("/login", handleLogin);
router.post("/refresh", handleRefreshToken);
router.post("/logout", handleLogout);
router.get("/me", handleGetMe);

export { router as authRouter };
