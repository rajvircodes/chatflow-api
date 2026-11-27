import { createServer } from "node:http";
import app from "./app.js";
import { env } from "./config/env.js";

// Create HTTP server
const httpServer = createServer(app);

// Start server
httpServer.listen(env.PORT, () => {
  console.log(`
 ChatFlow API Server Started

Environment: ${env.NODE_ENV}
Port: ${env.PORT}
URL: http://localhost:${env.PORT}
  `);
});