import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import express from "express";
import path from "path";
import { Resend } from "resend";
import { storage } from "./storage";
import { insertContactSubmissionSchema, insertGalleryItemSchema } from "@shared/schema";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_PASSWORD) {
  console.warn("WARNING: ADMIN_PASSWORD environment variable is not set. Admin features will be disabled.");
}

function adminAuth(req: Request, res: Response, next: NextFunction) {
  if (!ADMIN_PASSWORD) {
    return res.status(503).json({ message: "Admin features are disabled. Please configure ADMIN_PASSWORD." });
  }
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  
  const token = authHeader.replace('Bearer ', '');
  
  // Try to decode the session token
  try {
    const decoded = Buffer.from(token, 'base64').toString();
    const [password] = decoded.split(':');
    if (password === ADMIN_PASSWORD) {
      return next();
    }
  } catch {
    // Token is not base64 encoded, might be the raw password
  }
  
  // Fallback: check if it's the raw password (for backwards compatibility during session)
  if (token === ADMIN_PASSWORD) {
    return next();
  }
  
  return res.status(401).json({ message: "Unauthorized" });
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve static files from attached_assets
  app.use("/attached_assets", express.static(path.resolve(import.meta.dirname, "..", "attached_assets")));

  // Public API: Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const parsed = insertContactSubmissionSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid submission data", errors: parsed.error.errors });
      }
      const submission = await storage.createContactSubmission(parsed.data);
      
      // Send email notification to the business
      if (resend) {
        try {
          await resend.emails.send({
            from: "Car Doctors Website <onboarding@resend.dev>",
            to: "cardoctorscc@gmail.com",
            subject: `New Contact Form Submission from ${parsed.data.name}`,
            html: `
              <h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${parsed.data.name}</p>
              <p><strong>Email:</strong> ${parsed.data.email}</p>
              <p><strong>Phone:</strong> ${parsed.data.phone || "Not provided"}</p>
              <p><strong>Message:</strong></p>
              <p>${parsed.data.message}</p>
              <hr>
              <p><small>This message was sent from the Car Doctors Collision Center website contact form.</small></p>
            `,
          });
          console.log("Email notification sent successfully");
        } catch (emailError) {
          console.error("Failed to send email notification:", emailError);
          // Don't fail the whole request if email fails - the submission is already saved
        }
      }
      
      res.status(201).json({ message: "Thank you for your message! We'll get back to you soon.", submission });
    } catch (error) {
      console.error("Contact submission error:", error);
      res.status(500).json({ message: "Failed to submit contact form" });
    }
  });

  // Public API: Get gallery items
  app.get("/api/gallery", async (req, res) => {
    try {
      const items = await storage.getGalleryItems();
      res.json(items);
    } catch (error) {
      console.error("Gallery fetch error:", error);
      res.status(500).json({ message: "Failed to fetch gallery items" });
    }
  });

  // Admin API: Verify admin password
  app.post("/api/admin/login", (req, res) => {
    if (!ADMIN_PASSWORD) {
      return res.status(503).json({ success: false, message: "Admin features are disabled. Please configure ADMIN_PASSWORD." });
    }
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
      // Generate a simple session token (hash of password + timestamp for basic obscurity)
      const sessionToken = Buffer.from(`${ADMIN_PASSWORD}:${Date.now()}`).toString('base64');
      res.json({ success: true, token: sessionToken });
    } else {
      res.status(401).json({ success: false, message: "Invalid password" });
    }
  });

  // Admin API: Get contact submissions
  app.get("/api/admin/contacts", adminAuth, async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error("Contact fetch error:", error);
      res.status(500).json({ message: "Failed to fetch contact submissions" });
    }
  });

  // Admin API: Mark contact as read
  app.patch("/api/admin/contacts/:id/read", adminAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.markContactSubmissionRead(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Contact update error:", error);
      res.status(500).json({ message: "Failed to update contact submission" });
    }
  });

  // Admin API: Delete contact
  app.delete("/api/admin/contacts/:id", adminAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteContactSubmission(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Contact delete error:", error);
      res.status(500).json({ message: "Failed to delete contact submission" });
    }
  });

  // Admin API: Create gallery item
  app.post("/api/admin/gallery", adminAuth, async (req, res) => {
    try {
      const parsed = insertGalleryItemSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid gallery item data", errors: parsed.error.errors });
      }
      const item = await storage.createGalleryItem(parsed.data);
      res.status(201).json(item);
    } catch (error) {
      console.error("Gallery create error:", error);
      res.status(500).json({ message: "Failed to create gallery item" });
    }
  });

  // Admin API: Update gallery item
  app.patch("/api/admin/gallery/:id", adminAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const item = await storage.updateGalleryItem(id, req.body);
      if (!item) {
        return res.status(404).json({ message: "Gallery item not found" });
      }
      res.json(item);
    } catch (error) {
      console.error("Gallery update error:", error);
      res.status(500).json({ message: "Failed to update gallery item" });
    }
  });

  // Admin API: Delete gallery item
  app.delete("/api/admin/gallery/:id", adminAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteGalleryItem(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Gallery delete error:", error);
      res.status(500).json({ message: "Failed to delete gallery item" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
