import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Seed data on startup
  storage.seedData().catch(console.error);

  app.get(api.data.list.path, async (req, res) => {
    try {
      // Manual parsing of query params since they come as strings
      // We pass them to storage which handles undefined checks
      const filters = {
        endYear: req.query.endYear as string,
        topic: req.query.topic as string,
        sector: req.query.sector as string,
        region: req.query.region as string,
        pest: req.query.pest as string,
        source: req.query.source as string,
        swot: req.query.swot as string,
        country: req.query.country as string,
        city: req.query.city as string,
        limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
      };

      const data = await storage.getDataPoints(filters);
      res.json(data);
    } catch (err) {
      console.error("Error fetching data:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.data.filterOptions.path, async (req, res) => {
    try {
      const options = await storage.getFilterOptions();
      res.json(options);
    } catch (err) {
      console.error("Error fetching filter options:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
