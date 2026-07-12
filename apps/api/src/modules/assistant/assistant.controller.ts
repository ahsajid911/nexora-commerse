import type { Request, Response } from "express";

import { handleChat } from "./assistant.service.js";

export async function handleChatMessage(req: Request, res: Response): Promise<void> {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: "messages array is required" });
    return;
  }

  try {
    const response = await handleChat(messages);
    res.json(response);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Chat failed";
    res.status(500).json({ error: message });
  }
}
