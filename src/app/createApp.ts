import express from "express";
import { router } from "../routes";
import { errorHandler } from "../middlewares/errorHandler";

export function createApp() {
  const app = express();

  app.use(express.json());
  app.get("/", (_req, res) => {
    res.type("html").send(`
        <html>
        <head>
            <title>Banqo Backend Assessment</title>
            <style>
            body { font-family: Arial, sans-serif; padding: 40px; }
            code { background: #f4f4f4; padding: 4px 6px; }
            </style>
        </head>
        <body>
            <h1>Banqo Backend Assessment</h1>
            <p>Supply-chain financing workflow API is running.</p>

            <h3>Available Routes</h3>
            <ul>
            <li><code>GET /health</code></li>
            <li><code>POST /purchase-orders</code></li>
            <li><code>POST /transactions/:id/documents</code></li>
            <li><code>POST /transactions/:id/request-funding</code></li>
            </ul>

            <p><strong>Note:</strong> In-memory storage. No authentication by design.</p>
        </body>
        </html>
    `);
});

  app.get("/health", (_req, res) => res.status(200).json({ ok: true }));

  app.use(router);

  app.use(errorHandler);

  return app;
}
