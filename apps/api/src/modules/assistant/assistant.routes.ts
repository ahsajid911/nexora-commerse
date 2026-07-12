import { Router, type Router as ExpressRouter } from "express";

import { handleChatMessage } from "./assistant.controller.js";

const router: ExpressRouter = Router();

router.post("/chat", handleChatMessage);

export { router as assistantRouter };
