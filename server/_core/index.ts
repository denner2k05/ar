import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { publicPlatformScript } from "./publicConfig";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";

async function startServer() {
  const app = express();
  const server = createServer(app);
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
  app.get("/api/platform/config.js", (_req, res) => {
    res.set("Cache-Control", "no-store").type("application/javascript").send(publicPlatformScript());
  });
  app.post("/api/checkout", async (req, res) => {
    const { checkIn, checkOut, guests, total } = req.body ?? {};
    const accessToken = process.env.MP_ACCESS_TOKEN;
    if (!accessToken) return res.json({ demo: true, checkIn, checkOut, guests, total });
    try {
      const origin = process.env.PUBLIC_APP_URL || `${req.protocol}://${req.get("host")}`;
      const isLocalOrigin = /localhost|127\.0\.0\.1|0\.0\.0\.0/.test(origin);
      const preference = {
        items: [{ title: "Casa acolhedora com piscina", quantity: 1, currency_id: "BRL", unit_price: Number(total) || 0 }],
        payer: { name: "Visitante da apresentação" },
        ...(isLocalOrigin ? {} : {
          back_urls: { success: `${origin}/?payment=success`, failure: `${origin}/?payment=failure`, pending: `${origin}/?payment=pending` },
          auto_return: "approved",
        }),
        metadata: { checkIn, checkOut, guests },
      };
      const mpResponse = await fetch("https://api.mercadopago.com/checkout/preferences", { method: "POST", headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" }, body: JSON.stringify(preference) });
      if (!mpResponse.ok) {
        const rejection = (await mpResponse.text()).slice(0, 500);
        console.error("Mercado Pago preference rejected", mpResponse.status, rejection);
        return res.status(502).json({ error: "Mercado Pago recusou a preferência", mp_status: mpResponse.status });
      }
      const data = await mpResponse.json() as { init_point?: string; sandbox_init_point?: string };
      return res.json({ init_point: data.init_point ?? data.sandbox_init_point });
    } catch (error) {
      console.error("Mercado Pago checkout error", error);
      return res.status(500).json({ error: "Não foi possível criar o checkout" });
    }
  });
  registerOAuthRoutes(app);
  app.use("/api/trpc", createExpressMiddleware({ router: appRouter, createContext }));
  if (process.env.NODE_ENV === "development") await setupVite(app, server); else serveStatic(app);
  const port = Number(process.env.PORT || "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT");
  server.on("error", error => { console.error("Server failed:", error.message); process.exit(1); });
  server.listen(port, "0.0.0.0", () => console.log(`Server listening on port ${port}`));
}

startServer().catch(error => { console.error(error); process.exit(1); });
