import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { workflowData } from "./workflow-data";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/workflow", (req, res) => {
    res.json(workflowData);
  });

  const httpServer = createServer(app);

  return httpServer;
}
