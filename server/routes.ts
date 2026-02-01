import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import express from "express";
import path from "path";
import { Resend } from "resend";
import { storage } from "./storage";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";
import { insertContactSubmissionSchema, insertGalleryItemSchema, insertNewsletterSubscriberSchema } from "@shared/schema";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const objectStorageService = new ObjectStorageService();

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
  // Health check endpoint for deployment
  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  // Sitemap.xml for SEO
  app.get("/sitemap.xml", (_req, res) => {
    const baseUrl = "https://cardoctorsmargate.com";
    const today = new Date().toISOString().split('T')[0];
    
    const blogSlugs = [
      "florida-weather-paint-protection",
      "common-collision-damage",
      "after-accident-guide",
      "insurance-claims",
      "paint-maintenance",
      "professional-repair-benefits",
      "frame-damage-guide"
    ];

    const staticPages = [
      { url: "/", priority: "1.0", changefreq: "weekly" },
      { url: "/about", priority: "0.8", changefreq: "monthly" },
      { url: "/services", priority: "0.9", changefreq: "monthly" },
      { url: "/blog", priority: "0.8", changefreq: "weekly" },
      { url: "/faq", priority: "0.7", changefreq: "monthly" },
      { url: "/privacy", priority: "0.3", changefreq: "yearly" },
      { url: "/accessibility", priority: "0.3", changefreq: "yearly" }
    ];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages.map(page => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
${blogSlugs.map(slug => `  <url>
    <loc>${baseUrl}/blog/${slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`).join('\n')}
</urlset>`;

    res.header("Content-Type", "application/xml");
    res.send(sitemap);
  });

  // Robots.txt for SEO
  app.get("/robots.txt", (_req, res) => {
    const robotsTxt = `User-agent: *
Allow: /

Sitemap: https://cardoctorsmargate.com/sitemap.xml`;
    res.header("Content-Type", "text/plain");
    res.send(robotsTxt);
  });

  // Serve static files from attached_assets
  app.use("/attached_assets", express.static(path.resolve(import.meta.dirname, "..", "attached_assets")));

  // Public API: Get presigned URL for file uploads
  app.post("/api/uploads/presign", async (req, res) => {
    try {
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Presign URL error:", error);
      res.status(500).json({ message: "Failed to generate upload URL" });
    }
  });

  // Public API: Serve uploaded objects
  app.get("/objects/:objectPath(*)", async (req, res) => {
    try {
      const objectFile = await objectStorageService.getObjectEntityFile(req.path);
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Object fetch error:", error);
      if (error instanceof ObjectNotFoundError) {
        return res.sendStatus(404);
      }
      return res.sendStatus(500);
    }
  });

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
          const images = parsed.data.images || [];
          const vinImage = parsed.data.vinImage;
          const baseUrl = 'https://cardoctorsmargate.com';
          
          const vinImageHtml = vinImage 
            ? `<p><strong>VIN Photo:</strong> <a href="${baseUrl}${vinImage}">View VIN Photo</a></p>`
            : '';
          
          const imageLinksHtml = images.length > 0 
            ? `<p><strong>Damage Photos:</strong></p><ul>${images.map((img: string, i: number) => `<li><a href="${baseUrl}${img}">Photo ${i + 1}</a></li>`).join('')}</ul>`
            : '';
          
          await resend.emails.send({
            from: "Car Doctors Website <noreply@cardoctorsmargate.com>",
            to: "cardoctorscc@gmail.com",
            subject: `New Estimate Request from ${parsed.data.name}`,
            html: `
              <h2>New Estimate Request</h2>
              <p><strong>Name:</strong> ${parsed.data.name}</p>
              <p><strong>Email:</strong> ${parsed.data.email}</p>
              <p><strong>Phone:</strong> ${parsed.data.phone || "Not provided"}</p>
              <p><strong>Vehicle:</strong> ${parsed.data.vehicle || "Not provided"}</p>
              <p><strong>Service Needed:</strong> ${parsed.data.service || "Not specified"}</p>
              <p><strong>Damage Description:</strong></p>
              <p>${parsed.data.message}</p>
              ${vinImageHtml}
              ${imageLinksHtml}
              <hr>
              <p><small>This message was sent from the Car Doctors Collision Center website contact form.</small></p>
            `,
          });
          console.log("Email notification sent successfully");
        } catch (emailError) {
          console.error("Failed to send email notification:", emailError);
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

  // Public API: Newsletter subscription
  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      const parsed = insertNewsletterSubscriberSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Please enter a valid email address" });
      }
      await storage.createNewsletterSubscriber(parsed.data);
      
      // Send welcome email to new subscriber
      if (resend) {
        try {
          await resend.emails.send({
            from: "Car Doctors Collision Center <noreply@cardoctorsmargate.com>",
            to: parsed.data.email,
            subject: "Welcome to the Car Doctors Family!",
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="padding: 30px 20px; text-align: center; background-color: #ffffff;">
                  <img src="https://cardoctorsmargate.com/attached_assets/C29FD969-40ED-4AEC-B830-CEAAE7E3B850_1766150828952.png" alt="Car Doctors Collision Center" style="max-height: 120px; width: auto;" />
                </div>
                <div style="padding: 30px; background-color: #f9f9f9;">
                  <h2 style="color: #1a365d;">Welcome to the Family!</h2>
                  <p style="color: #333; font-size: 16px; line-height: 1.6;">
                    Thank you for joining the Car Doctors Collision Center newsletter!
                  </p>
                  <p style="color: #333; font-size: 16px; line-height: 1.6;">
                    Here's what you can expect from us:
                  </p>
                  <ul style="color: #333; font-size: 16px; line-height: 1.8;">
                    <li><strong>Exclusive offers</strong> – Special discounts just for subscribers</li>
                    <li><strong>Car care tips</strong> – Simple ways to keep your vehicle looking great</li>
                    <li><strong>Seasonal reminders</strong> – Important maintenance tips for Florida weather</li>
                    <li><strong>News & updates</strong> – What's happening at the shop</li>
                  </ul>
                  <p style="color: #333; font-size: 16px; line-height: 1.6;">
                    We won't spam you – just helpful info and occasional deals.
                  </p>
                  <p style="color: #333; font-size: 16px; line-height: 1.6;">
                    Thanks for being part of our community!
                  </p>
                </div>
                <div style="background-color: #1a365d; padding: 20px; text-align: center;">
                  <p style="color: white; margin: 0 0 10px 0; font-weight: bold;">Car Doctors Collision Center</p>
                  <p style="color: #ccc; margin: 0; font-size: 14px;">(954) 907-2869</p>
                  <p style="color: #ccc; margin: 5px 0 0 0; font-size: 14px;">206 Margate Court, Suite 204, Margate, FL 33063</p>
                </div>
              </div>
            `,
          });
          console.log("Welcome email sent to:", parsed.data.email);
        } catch (emailError) {
          console.error("Failed to send welcome email:", emailError);
        }
      }
      
      res.status(201).json({ message: "Thanks for subscribing! Check your inbox for a welcome email." });
    } catch (error: any) {
      if (error.code === '23505') {
        return res.status(400).json({ message: "This email is already subscribed!" });
      }
      console.error("Newsletter subscribe error:", error);
      res.status(500).json({ message: "Failed to subscribe. Please try again." });
    }
  });

  // Admin API: Get newsletter subscribers
  app.get("/api/admin/subscribers", adminAuth, async (req, res) => {
    try {
      const subscribers = await storage.getNewsletterSubscribers();
      res.json(subscribers);
    } catch (error) {
      console.error("Subscribers fetch error:", error);
      res.status(500).json({ message: "Failed to fetch subscribers" });
    }
  });

  // Admin API: Delete subscriber
  app.delete("/api/admin/subscribers/:id", adminAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteNewsletterSubscriber(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Subscriber delete error:", error);
      res.status(500).json({ message: "Failed to delete subscriber" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
