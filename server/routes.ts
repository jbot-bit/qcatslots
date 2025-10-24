import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertGameSpinSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Record a game spin
  app.post("/api/spins", async (req, res) => {
    try {
      const validatedData = insertGameSpinSchema.parse(req.body);
      const spin = await storage.recordGameSpin(validatedData);
      res.json(spin);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Internal server error" });
      }
    }
  });

  // Get game spin statistics
  app.get("/api/spins/stats", async (req, res) => {
    try {
      const stats = await storage.getGameSpinStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get all game spins
  app.get("/api/spins", async (req, res) => {
    try {
      const spins = await storage.getAllGameSpins();
      res.json(spins);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
