# Car Doctors Collision Center Website

## Overview
Professional auto body shop website for Car Doctors Collision Center, a client project featuring a modern industrial aesthetic. The website includes a before/after gallery, working contact form with backend processing, and an admin panel for content management.

## Business Information
- **Name**: Car Doctors Collision Center
- **Phone**: (954) 907-2869
- **Address**: 204 Margate Court, Margate, FL 33063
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
6. **SEO**: Comprehensive meta tags, JSON-LD structured data, local business schema
7. **Google Analytics 4**: Tracks page views and form submissions for monthly client reporting (Measurement ID: G-SV1FPXVJ1L)
8. **Bilingual Support (English/Spanish)**: Language toggle in header, translations for all main homepage sections
9. **Newsletter Signup**: Collects email and phone numbers for marketing campaigns (Brevo/SMS integration pending)

## Environment Variables
- `ADMIN_PASSWORD` (required) - Password for admin panel access
- `RESEND_API_KEY` (required) - Resend.com API key for email notifications
- `SESSION_SECRET` - Session encryption key
- `DATABASE_URL` - PostgreSQL connection string (auto-configured)
- `PRIVATE_OBJECT_DIR` (required for photo uploads) - Object Storage bucket path (e.g., /bucket-name)

## Recent Changes
- January 2026: Added bilingual support (English/Español) with language toggle in header
- January 2026: Created comprehensive Spanish translations for all main homepage sections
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
- **Translations**: `client/src/lib/translations.ts` - English and Spanish translation objects
- **Language Toggle**: `client/src/components/LanguageToggle.tsx` - Dropdown selector with globe icon
- **Translated Components**: Hero, Services, Gallery, WhyChooseUs, Testimonials, ContactSection, NewsletterSignup, NewsletterBar, Footer, Header navigation
- **English-only Pages**: FAQ, About, Blog articles (custom content not yet translated)

## Design Preferences
- Industrial-modern aesthetic
- Font: Montserrat for headings, Open Sans for body
- Mobile-responsive design
- Clickable address linking to Google Maps
