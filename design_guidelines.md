# Body Shop Website Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based with Service Industry Focus

Drawing inspiration from professional service industries where visual proof and trust are paramount (automotive dealerships, home services, construction portfolios). The design emphasizes credibility through high-quality imagery while maintaining approachable professionalism.

**Key Design Principles:**
- Trust through visual proof: Before/after imagery as the primary credibility driver
- Professional industrial aesthetic with modern refinement
- Clear, decisive calls-to-action throughout
- Mobile-first for customers researching on-the-go

## Typography

**Font Families:**
- Primary (Headings): Inter or Montserrat - 700/800 weights for strong presence
- Secondary (Body): Open Sans or Roboto - 400/600 weights for readability

**Hierarchy:**
- H1: 3xl to 5xl (Hero headlines) - Bold, commanding attention
- H2: 2xl to 4xl (Section headers) - Strong visual breaks
- H3: xl to 2xl (Service titles, subsections)
- Body: base to lg (Descriptions, form labels)
- Small: sm (Fine print, captions)

## Layout System

**Spacing Units:** Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Component padding: p-6 to p-8 (mobile) | p-12 to p-16 (desktop)
- Section spacing: py-16 to py-20 (mobile) | py-24 to py-32 (desktop)
- Grid gaps: gap-6 to gap-8 for gallery layouts
- Container max-width: max-w-7xl for content sections

**Grid Structure:**
- Mobile: Single column stacking
- Tablet: 2-column for features/services (md:grid-cols-2)
- Desktop: 3-column for gallery grid (lg:grid-cols-3)

## Component Library

### Navigation
- Fixed/sticky header with logo left, navigation center/right
- Mobile: Hamburger menu with full-screen overlay
- CTA button in header: "Get Free Estimate" or "Contact Us"
- Include phone number prominently in header (clickable on mobile)

### Hero Section
- **Large background image:** Professional body shop environment or satisfied customer with repaired vehicle
- Height: 70-80vh for impact
- Overlay gradient for text legibility
- Centered content with:
  - Bold headline: "Expert Auto Body Repair You Can Trust"
  - Supporting subheadline highlighting years in business/certifications
  - Dual CTAs: Primary "Schedule Appointment" + Secondary "View Our Work"
  - Buttons with blurred backgrounds (backdrop-blur-md) for visibility
- Trust indicators below CTAs: "Licensed & Insured" • "20+ Years Experience" • "Free Estimates"

### Before/After Gallery Section
- **Critical Feature:** Interactive before/after image slider using comparison libraries
- Grid layout: 1 column mobile | 2 columns tablet | 3 columns desktop
- Each gallery item:
  - High-quality before/after images
  - Service type label (Collision Repair, Paint Work, Dent Removal)
  - Optional: Vehicle year/make/model caption
- Lightbox modal for full-screen viewing with navigation between images
- Minimum 9-12 showcase images for credibility

### Services Section
- 2-column grid (mobile: 1 column)
- Each service card includes:
  - Icon or small supporting image
  - Service name (h3 level)
  - 2-3 sentence description
  - "Learn More" link
- Core services: Collision Repair, Paintless Dent Removal, Auto Painting, Frame Straightening, Insurance Claims, Detailing

### Contact Section
- Split layout: Contact form (60%) | Business info (40%)
- **Contact Form Fields:**
  - Name (text input)
  - Email (email input)
  - Phone (tel input)
  - Vehicle Year/Make/Model (text input)
  - Service Needed (select dropdown)
  - Message/Damage Description (textarea)
  - Submit button: "Request Estimate"
- **Business Information Panel:**
  - Shop address with map integration (Google Maps embed or static map)
  - Phone number (large, clickable)
  - Email address
  - Business hours (formatted table)
  - Accepted insurance providers badges/logos

### Why Choose Us Section
- 3-4 column grid (mobile: stack)
- Key differentiators with icons:
  - Certified Technicians
  - Lifetime Warranty
  - Insurance Approved
  - Fast Turnaround
- Each with title + brief explanation

### Footer
- Three-column layout (mobile: stack)
  - Column 1: Logo, brief tagline, social media links
  - Column 2: Quick links (Services, Gallery, Contact, Privacy)
  - Column 3: Contact summary (address, phone, hours)
- Bottom bar: Copyright, certifications/affiliations badges

## Images

**Required Images:**
1. **Hero Background (1):** Professional shop exterior or clean repair bay with technicians working - conveys professionalism and scale
2. **Before/After Gallery (9-12):** High-resolution damage/repair comparisons - various vehicle types and damage scenarios
3. **Services Supporting (4-6):** Optional contextual images for service cards showing specific repair types
4. **Team/Facility (2-3):** Shop interior, equipment, or team members for credibility section

**Image Treatment:**
- Before/after: Consistent aspect ratio (4:3 or 3:2), high quality, well-lit
- Hero: Slightly desaturated with warm undertones for professional feel
- Gallery thumbnails: Subtle rounded corners (rounded-lg)

## Unique Elements

**Industrial-Modern Aesthetic:**
- Clean lines with subtle mechanical/automotive visual cues
- Border accents using medium weight (border-2)
- Card elevations using shadow-lg for depth
- Rounded corners: rounded-lg to rounded-xl (not too soft, maintains industrial feel)

**Trust-Building Elements:**
- Customer testimonial cards scattered between sections (2-3 testimonials)
- Certification badges: I-CAR, ASE, manufacturer certifications
- Insurance company logos in footer/contact section
- Response time guarantee: "We respond within 2 hours" badge

**Mobile Optimization:**
- Click-to-call buttons prominently placed
- Simplified gallery grid (larger images on mobile)
- Sticky "Get Estimate" button on mobile scroll
- Location-based: One-tap directions button

## Animations

**Minimal, Purposeful Motion:**
- Smooth scroll to section navigation
- Gallery image hover: subtle scale (1.05) with transition
- Before/after slider: smooth drag interaction
- Form validation: gentle shake on error
- No auto-playing carousels or distracting motion

**Page Structure:**
1. Hero with CTAs
2. Why Choose Us (trust indicators)
3. Services Grid
4. Before/After Gallery (primary visual proof)
5. Testimonials
6. Contact Form + Business Info
7. Footer

This design prioritizes visual proof through the gallery while maintaining professional credibility throughout. The layout guides users from awareness (hero) → credibility (services/gallery) → action (contact).