import "dotenv/config";

import { app } from "./app.js";
import { connectDB } from "./lib/db.js";
import { redis } from "./lib/redis.js";

const port = process.env["PORT"] ?? 4000;

async function start() {
  await connectDB();
  await redis.ping();

  app.listen(port, () => {
    console.log(`API server running on http://localhost:${port}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
