import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";
import path from "path";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // Serve static files from attached_assets
  app.use("/attached_assets", express.static(path.resolve(import.meta.dirname, "..", "attached_assets")));

  const httpServer = createServer(app);

  return httpServer;
}
