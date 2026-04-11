# Car Doctors Collision Center Website

## Overview
Professional auto body shop website for Car Doctors Collision Center, a client project featuring a modern industrial aesthetic. The website includes a before/after gallery, working contact form with backend processing, and an admin panel for content management.

## Business Information
- **Name**: Car Doctors Collision Center
- **Phone**: (954) 907-2869
- **Address**: 206 Margate Court, Suite 204, Margate, FL 33063
- **Email**: cardoctorscc@gmail.com
- **Hours**: Mon-Fri 8:00 AM - 5:00 PM, Saturday 9:00 AM - 1:00 PM, Sunday Closed

## Project Architecture

### Frontend (React + Vite)
- `client/src/pages/Home.tsx` - Main landing page with gallery and contact sections
- `client/src/pages/Admin.tsx` - Admin panel for managing contacts and gallery
- `client/src/components/Gallery.tsx` - Before/after image gallery
- `client/src/components/ContactSection.tsx` - Contact form with backend submission

### Backend (Express + PostgreSQL)
- `server/routes.ts` - API endpoints for contact form and admin panel
- `server/storage.ts` - Database operations using Drizzle ORM
- `shared/schema.ts` - Database schema definitions

### Database Tables
- `contact_submissions` - Stores contact form submissions with name, email, phone, message
- `gallery_items` - Stores before/after image pairs with vehicle info

## Key Features
1. **Contact Form**: Submits to PostgreSQL database, viewable in admin panel
2. **Photo Upload**: Customers can upload up to 5 photos of vehicle damage with their estimate request
3. **Email Notifications**: Sends email to cardoctorscc@gmail.com when contact form is submitted (via Resend)
4. **Gallery**: Before/after images with vehicle year/make/model
5. **Admin Panel**: Password-protected at `/admin` for managing content with photo previews
6. **SEO**: Comprehensive meta tags, JSON-LD structured data, local business schema, sitemap.xml, robots.txt
7. **Google Analytics 4**: Tracks page views and form submissions for monthly client reporting (Measurement ID: G-SV1FPXVJ1L)
8. **Bilingual Support (English/Spanish)**: Complete website translation - all pages switch between English and Spanish
9. **Newsletter Signup**: Collects email and phone numbers for marketing campaigns (Brevo/SMS integration pending)

## Environment Variables
- `ADMIN_PASSWORD` (required) - Password for admin panel access
- `RESEND_API_KEY` (required) - Resend.com API key for email notifications
- `SESSION_SECRET` - Session encryption key
- `DATABASE_URL` - PostgreSQL connection string (auto-configured)
- `PRIVATE_OBJECT_DIR` (required for photo uploads) - Object Storage bucket path (e.g., /bucket-name)

## Recent Changes
- April 2026: Added new SEO blog article "How to Choose the Right Body Shop After an Accident" (fully bilingual)
- March 2026: Added 7 individual service detail pages with SEO-optimized URLs, full bilingual content, FAQs, process steps, and CTAs
- March 2026: Added services dropdown menu in header navigation (desktop hover + mobile expandable)
- March 2026: Added new SEO blog article "Signs of Hidden Damage After a Fender Bender" (fully bilingual)
- March 2026: Added before/after image comparison slider to gallery (drag to compare)
- March 2026: Added photos to all 6 Services cards and 4 Why Choose Us cards
- February 2026: Added sitemap.xml and robots.txt for Google crawling/indexing
- February 2026: Added new SEO blog article "Florida Weather and Your Car's Paint: Protection Tips" (fully bilingual)
- January 2026: Complete bilingual support - ALL pages now fully translated (FAQ, About, Services, Blog, Privacy, Accessibility)
- January 2026: Spanish translations for all 6 Google customer testimonials/reviews
- January 2026: Language toggle always visible in header next to menu button
- January 2026: Language preference persisted in localStorage for returning visitors
- December 2024: Added BrandGen Marketing & Media Group agency credit in footer with link to brandgenmarketing.com
- December 2024: Added customer testimonials section with 5 five-star Google reviews (5.0 rating)
- December 2024: Added Privacy Policy and Accessibility Statement pages
- December 2024: Added Google Analytics 4 tracking (Measurement ID: G-SV1FPXVJ1L)
- December 2024: Added photo upload feature (up to 5 photos, 10MB each) for estimate requests
- December 2024: Added Resend email notifications for contact form submissions
- December 2024: Added SEO/GEO/AEO optimization with JSON-LD schema
- December 2024: Built admin panel with password authentication
- December 2024: Contact form now saves to database
- December 2024: Removed hardcoded admin password fallback for security

## Bilingual System
- **Language Context**: `client/src/lib/language-context.tsx` - React Context provider with localStorage persistence
- **Translations**: `client/src/lib/translations.ts` - English and Spanish translation objects with extended content:
  - `translations` - Core UI strings for both languages
  - `faqContent` - All 12 FAQ questions/answers in both languages
  - `privacyContent` - Complete Privacy Policy in both languages
  - `accessibilityContent` - Complete Accessibility Statement in both languages
  - `servicesPageContent` - All 7 services with descriptions/features in both languages
  - `blogPageContent` - Blog UI and all 7 post titles/excerpts in both languages
  - `aboutPageContent` - Owner story, family business, promise sections in both languages
  - `testimonialsData` - All 6 Google customer reviews translated to Spanish
- **Language Toggle**: `client/src/components/LanguageToggle.tsx` - Always visible dropdown in header with globe icon
- **Fully Translated Pages**: Homepage (all sections), FAQ, About, Services, Blog (listing AND all 7 individual articles), Privacy Policy, Accessibility Statement, Testimonials
- **Blog Article Translations**: `client/src/pages/BlogPost.tsx` - Contains `blogContentEn` and `blogContentEs` objects with complete translations for all 9 articles:
  - "How to Choose the Right Body Shop After an Accident" / "Cómo Elegir el Taller de Carrocería Correcto Después de un Accidente" (NEW - April 2026)
  - "Signs of Hidden Damage After a Fender Bender" / "Señales de Daño Oculto Después de un Choque Menor"
  - "Florida Weather and Your Car's Paint: Protection Tips" / "El Clima de Florida y la Pintura de Su Auto: Consejos de Protección"
  - "Top 5 Most Common Types of Collision Damage" / "Los 5 Tipos Más Comunes de Daños por Colisión"
  - "What to Do Immediately After a Car Accident" / "Qué Hacer Inmediatamente Después de un Accidente de Auto"
  - "Understanding Insurance Claims for Collision Repair" / "Entendiendo los Reclamos de Seguro para Reparación de Colisiones"
  - "How to Maintain Your Vehicle's Paint After Repair" / "Cómo Mantener la Pintura de Su Vehículo Después de la Reparación"
  - "The Benefits of Professional Collision Repair" / "Los Beneficios de la Reparación Profesional de Colisiones"
  - "Frame Damage: What You Need to Know" / "Daño de Chasis: Lo Que Necesita Saber"
- **Not Translated**: Company logo "Car Doctors Collision Center" (business name stays in English)

## Design Preferences
- Industrial-modern aesthetic
- Font: Montserrat for headings, Open Sans for body
- Mobile-responsive design
- Clickable address linking to Google Maps
