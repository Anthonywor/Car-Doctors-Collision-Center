import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link, useParams, useLocation } from "wouter";
import { Phone, CheckCircle, ArrowLeft, Shield, Star, Clock, Award } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { useEffect } from "react";

import collisionImg from "../assets/svc-collision.png";
import paintingImg from "../assets/svc-painting.png";
import dentImg from "../assets/svc-dent.png";
import frameImg from "../assets/svc-frame.png";
import insuranceImg from "../assets/svc-insurance.png";
import detailingImg from "../assets/svc-detailing.png";
import glassImg from "../assets/svc-glass.png";

const serviceImages: Record<string, string> = {
  "collision-repair": collisionImg,
  "frame-straightening": frameImg,
  "auto-painting": paintingImg,
  "dent-repair": dentImg,
  "bumper-repair": collisionImg,
  "glass-replacement": glassImg,
  "insurance-claims": insuranceImg,
};

const serviceDetailContent: Record<string, Record<string, {
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  intro: string;
  whatWeOffer: string;
  offerings: string[];
  processTitle: string;
  processSteps: { step: string; desc: string }[];
  whyChooseTitle: string;
  whyChoosePoints: { title: string; desc: string }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
}>> = {
  en: {
    "collision-repair": {
      title: "Collision Repair",
      metaTitle: "Collision Repair Margate FL | Car Doctors Collision Center",
      metaDescription: "Expert collision repair in Margate, FL. From minor fender benders to major accidents — certified technicians, OEM parts, lifetime warranty. Call (954) 907-2869.",
      heroSubtitle: "Complete collision repair for all makes and models in Margate, FL",
      intro: "Whether you've been in a minor fender bender or a major collision, Car Doctors Collision Center has the expertise and equipment to restore your vehicle to pre-accident condition. Our certified technicians use factory-approved repair methods and OEM-quality parts to ensure your vehicle's safety, structural integrity, and appearance are fully restored.",
      whatWeOffer: "Our Collision Repair Services",
      offerings: [
        "Full structural and body panel repairs",
        "Bumper, fender, and quarter panel replacement",
        "Hood, trunk, and door repairs",
        "Airbag system inspection and replacement",
        "Mechanical component repair after collision",
        "Computerized damage assessment",
        "Direct insurance billing for all carriers",
        "Free written estimates"
      ],
      processTitle: "Our Collision Repair Process",
      processSteps: [
        { step: "Free Inspection", desc: "We perform a thorough visual and computerized assessment of all collision damage, including hidden structural issues." },
        { step: "Detailed Estimate", desc: "You receive a transparent, itemized estimate. We work directly with your insurance company to handle approvals." },
        { step: "Expert Repair", desc: "Our certified technicians repair your vehicle using OEM methods—frame straightening, panel replacement, and precision welding." },
        { step: "Paint & Finish", desc: "We match your factory color using computerized color-matching technology, finishing with a flawless, UV-resistant clear coat." },
        { step: "Quality Check", desc: "Every repaired vehicle undergoes a multi-point inspection to verify safety, fit, finish, and function before delivery." }
      ],
      whyChooseTitle: "Why Choose Car Doctors for Collision Repair?",
      whyChoosePoints: [
        { title: "Certified Technicians", desc: "Our team is trained and certified in the latest collision repair techniques for all makes and models." },
        { title: "OEM Parts & Paint", desc: "We use factory-quality parts and paint materials for repairs that meet manufacturer standards." },
        { title: "Lifetime Warranty", desc: "Every collision repair comes with our lifetime warranty on workmanship, giving you lasting peace of mind." },
        { title: "All Insurance Accepted", desc: "We work with every insurance company and handle the claims process so you don't have to." }
      ],
      faqTitle: "Collision Repair FAQ",
      faqs: [
        { q: "How long does collision repair take?", a: "Repair time depends on the extent of the damage. Minor repairs may take 2-3 days, while major collision repair can take 1-2 weeks. We provide a timeline estimate before starting work." },
        { q: "Will my car look the same after repair?", a: "Absolutely. Our goal is to restore your vehicle to its pre-accident condition. With computerized color matching and certified technicians, the repair will be virtually undetectable." },
        { q: "Do I have to use the shop my insurance recommends?", a: "No. In Florida, you have the right to choose any repair shop you prefer. You are not required to use an insurance company's preferred shop." },
        { q: "Do you offer a warranty on collision repairs?", a: "Yes! We offer a lifetime warranty on all collision repair workmanship. If any issue arises from our repair, we'll fix it at no charge." }
      ],
      ctaTitle: "Need Collision Repair in Margate?",
      ctaText: "Contact Car Doctors Collision Center for a free estimate. We'll restore your vehicle to pre-accident condition with quality workmanship backed by our lifetime warranty."
    },
    "frame-straightening": {
      title: "Frame Straightening & Structural Repair",
      metaTitle: "Frame Straightening Margate FL | Structural Auto Repair",
      metaDescription: "Precision frame straightening and structural repair in Margate, FL. Computerized frame measurement, hydraulic straightening, lifetime warranty. Call (954) 907-2869.",
      heroSubtitle: "Precision structural repair and frame straightening in Margate, FL",
      intro: "Frame damage from a collision can compromise your vehicle's safety, alignment, and handling. At Car Doctors Collision Center, we use advanced computerized measuring systems and hydraulic frame machines to restore your vehicle's frame and structure to exact factory specifications — down to the millimeter.",
      whatWeOffer: "Our Frame & Structural Services",
      offerings: [
        "Computerized 3D frame measurement",
        "Hydraulic frame straightening",
        "Unibody structural repair",
        "Body-on-frame repair",
        "Subframe and crossmember repair",
        "Structural welding and reinforcement",
        "Post-repair frame verification",
        "Alignment checks after structural work"
      ],
      processTitle: "Our Frame Repair Process",
      processSteps: [
        { step: "Digital Measurement", desc: "We use computerized frame measuring to map your vehicle's structure against factory specifications and identify deviations." },
        { step: "Damage Assessment", desc: "Our technicians identify all structural damage, including hidden issues in subframes, crossmembers, and mounting points." },
        { step: "Hydraulic Straightening", desc: "Using precision hydraulic equipment, we apply controlled force to bring the frame back to exact factory dimensions." },
        { step: "Structural Welding", desc: "When sections need replacement, we use factory-approved welding techniques to maintain structural integrity." },
        { step: "Verification", desc: "Post-repair measurements confirm your vehicle's frame is within factory tolerances before any cosmetic work begins." }
      ],
      whyChooseTitle: "Why Choose Car Doctors for Frame Repair?",
      whyChoosePoints: [
        { title: "Advanced Equipment", desc: "Our computerized frame measuring and hydraulic straightening systems deliver millimeter-level precision." },
        { title: "Safety First", desc: "Frame integrity is critical for crash protection. We never cut corners on structural repairs." },
        { title: "Certified Expertise", desc: "Our technicians are trained in both unibody and body-on-frame structural repair techniques." },
        { title: "Documented Results", desc: "We provide before-and-after frame measurements so you can see the precision of our work." }
      ],
      faqTitle: "Frame Repair FAQ",
      faqs: [
        { q: "How do I know if my car has frame damage?", a: "Signs include uneven tire wear, the car pulling to one side, doors or trunk not closing properly, and visible bending or crumpling under the vehicle. We offer free inspections." },
        { q: "Is frame damage repairable?", a: "In most cases, yes. Modern frame straightening equipment can restore frames to factory specifications. In rare cases of extreme damage, section replacement may be needed." },
        { q: "Is a car safe to drive after frame repair?", a: "When repaired properly by certified technicians using the right equipment, absolutely. We verify every repair against factory measurements before releasing the vehicle." },
        { q: "Will frame repair affect my car's value?", a: "Professional frame repair with documented measurements can preserve your vehicle's value. We provide a full report of the repair for your records." }
      ],
      ctaTitle: "Suspect Frame Damage?",
      ctaText: "Don't drive on a compromised frame. Contact Car Doctors Collision Center for a free frame inspection and estimate."
    },
    "auto-painting": {
      title: "Auto Body Painting & Refinishing",
      metaTitle: "Auto Body Painting Margate FL | Paint Refinishing & Color Matching",
      metaDescription: "Professional auto body painting in Margate, FL. Computerized color matching, OEM-quality paint, UV-resistant clear coat, flawless finish. Call (954) 907-2869.",
      heroSubtitle: "Factory-quality paint and refinishing in Margate, FL",
      intro: "A flawless paint job does more than restore your vehicle's appearance — it protects against corrosion, UV damage, and the elements. Car Doctors Collision Center uses computerized color-matching technology and premium OEM paint materials to deliver a finish that's indistinguishable from factory original. Our infrared curing system ensures a durable, long-lasting result.",
      whatWeOffer: "Our Painting & Refinishing Services",
      offerings: [
        "Complete vehicle repainting",
        "Computerized color matching",
        "Panel blending and spot painting",
        "Clear coat application and repair",
        "Scratch and chip touch-up",
        "Metallic and pearl paint finishes",
        "UV-resistant protective coatings",
        "Infrared paint curing for durability"
      ],
      processTitle: "Our Painting Process",
      processSteps: [
        { step: "Color Analysis", desc: "Using computerized spectrophotometry, we analyze your vehicle's exact color — accounting for age, sun exposure, and factory variations." },
        { step: "Surface Preparation", desc: "Proper prep is critical. We sand, prime, and mask every surface to ensure perfect paint adhesion and a smooth finish." },
        { step: "Paint Application", desc: "Multiple coats of basecoat are applied in our climate-controlled spray booth for a consistent, factory-quality finish." },
        { step: "Clear Coat", desc: "Premium UV-resistant clear coat is applied for gloss, depth, and long-term protection against Florida's sun and elements." },
        { step: "Curing & Polish", desc: "Our infrared curing system hardens the paint faster and more evenly. A final polish brings the finish to a showroom shine." }
      ],
      whyChooseTitle: "Why Choose Car Doctors for Auto Painting?",
      whyChoosePoints: [
        { title: "Precision Color Match", desc: "Our computerized system matches your paint code exactly, even accounting for aging and environmental wear." },
        { title: "Climate-Controlled Booth", desc: "Painting in a controlled environment eliminates dust and contamination for a flawless result." },
        { title: "UV Protection", desc: "Florida sun is intense. Our UV-resistant clear coats protect your paint from fading and oxidation." },
        { title: "Seamless Blending", desc: "We blend adjacent panels so the repair transitions are invisible — no obvious color differences." }
      ],
      faqTitle: "Auto Painting FAQ",
      faqs: [
        { q: "How long does auto painting take?", a: "A typical panel repair and repaint takes 2-3 days. A full vehicle repaint can take 5-7 business days depending on the scope of work." },
        { q: "Will the new paint match my car exactly?", a: "Yes. Our computerized color-matching system reads your vehicle's exact color and formulates paint to match perfectly, even on older vehicles." },
        { q: "How do I care for new paint?", a: "Avoid washing for 2 weeks after painting. After that, hand wash or use touchless washes, and apply wax or ceramic coating for extra protection." },
        { q: "Do you fix paint scratches and chips?", a: "Absolutely. From minor chips to deep scratches, we offer touch-up painting, spot repair, and full panel refinishing." }
      ],
      ctaTitle: "Need Auto Body Painting in Margate?",
      ctaText: "Whether it's a panel repair or a full repaint, Car Doctors delivers factory-quality results with premium materials and a lifetime warranty."
    },
    "dent-repair": {
      title: "Dent & Scratch Repair",
      metaTitle: "Dent Repair Margate FL | Paintless Dent Removal & Scratch Repair",
      metaDescription: "Professional dent and scratch repair in Margate, FL. Paintless dent removal (PDR), scratch buffing, panel resurfacing. Fast, affordable. Call (954) 907-2869.",
      heroSubtitle: "Expert dent removal and scratch repair in Margate, FL",
      intro: "Door dings, parking lot dents, and scratches happen to every vehicle. At Car Doctors Collision Center, we use precision techniques including paintless dent removal (PDR) to restore your vehicle's appearance quickly and affordably — often without needing a full repaint. From shallow dents to deep scratches, we make damage disappear.",
      whatWeOffer: "Our Dent & Scratch Services",
      offerings: [
        "Paintless dent removal (PDR)",
        "Traditional dent repair with body filler",
        "Scratch removal and buffing",
        "Deep scratch repair and touch-up painting",
        "Panel resurfacing and smoothing",
        "Hail damage repair",
        "Door ding and parking lot damage",
        "Minor collision dent repair"
      ],
      processTitle: "Our Dent Repair Process",
      processSteps: [
        { step: "Damage Assessment", desc: "We evaluate the size, depth, and location of each dent or scratch to determine the best repair approach." },
        { step: "Technique Selection", desc: "Shallow dents with intact paint are ideal for PDR. Deeper damage may require traditional repair methods." },
        { step: "Precision Repair", desc: "Using specialized tools, we carefully work dents from behind the panel or use filling and sanding techniques." },
        { step: "Paint Touch-Up", desc: "If paint was damaged, we apply color-matched touch-up or full panel refinishing for a seamless result." },
        { step: "Final Inspection", desc: "We inspect the repair under multiple light angles to ensure the surface is perfectly smooth and the finish is flawless." }
      ],
      whyChooseTitle: "Why Choose Car Doctors for Dent Repair?",
      whyChoosePoints: [
        { title: "PDR Expertise", desc: "Paintless dent removal preserves your factory paint, maintaining your vehicle's value and finish." },
        { title: "Fast Turnaround", desc: "Many dent and scratch repairs can be completed in one day, getting you back on the road quickly." },
        { title: "Affordable Solutions", desc: "PDR and minor scratch repair cost significantly less than traditional body work and repainting." },
        { title: "Invisible Results", desc: "Our goal is a repair that's completely invisible — no sign that damage ever occurred." }
      ],
      faqTitle: "Dent Repair FAQ",
      faqs: [
        { q: "What is paintless dent removal (PDR)?", a: "PDR is a technique that removes dents without damaging the paint. Specialized tools are used to gently push the metal back to its original shape from behind the panel." },
        { q: "Can all dents be fixed with PDR?", a: "PDR works best on shallow to medium dents where the paint is still intact. Very deep dents, creased dents, or those near panel edges may need traditional repair." },
        { q: "How much does dent repair cost?", a: "Small dents can often be repaired for $75-$150 with PDR. Larger dents or scratch repair varies based on damage severity. We provide free estimates." },
        { q: "How long does dent repair take?", a: "Many PDR repairs take just a few hours. Traditional dent and scratch repair typically takes 1-2 days depending on the extent of damage." }
      ],
      ctaTitle: "Got a Dent or Scratch?",
      ctaText: "Don't let dents and scratches diminish your vehicle's appearance. Contact Car Doctors for a fast, affordable repair."
    },
    "bumper-repair": {
      title: "Bumper Repair & Replacement",
      metaTitle: "Bumper Repair Margate FL | Front & Rear Bumper Replacement",
      metaDescription: "Front and rear bumper repair and replacement in Margate, FL. Plastic bumper repair, sensor recalibration, OEM parts, color matching. Call (954) 907-2869.",
      heroSubtitle: "Front and rear bumper repair specialists in Margate, FL",
      intro: "Bumpers are your vehicle's first line of defense in a collision, and they're also one of the most commonly damaged parts. At Car Doctors Collision Center, we repair cracked, dented, and scraped bumpers — or replace them entirely with OEM-quality parts. We also handle sensor and camera recalibration for modern vehicles with advanced safety systems.",
      whatWeOffer: "Our Bumper Services",
      offerings: [
        "Plastic bumper cover repair",
        "Bumper replacement with OEM parts",
        "Crack and hole repair",
        "Scuff and scrape removal",
        "Color-matched refinishing",
        "Parking sensor recalibration",
        "Backup camera realignment",
        "Bumper reinforcement bar repair"
      ],
      processTitle: "Our Bumper Repair Process",
      processSteps: [
        { step: "Inspection", desc: "We examine the bumper for cracks, structural damage, and sensor/camera issues — plus check the bumper reinforcement bar behind the cover." },
        { step: "Repair or Replace", desc: "For repairable damage, we use plastic welding and filling techniques. For severe damage, we replace the bumper cover with OEM parts." },
        { step: "Color Matching", desc: "Your bumper is refinished using computerized color-matching for a perfect blend with your vehicle's existing paint." },
        { step: "Sensor Calibration", desc: "If your vehicle has parking sensors, cameras, or radar, we recalibrate these systems after the bumper is reinstalled." },
        { step: "Fit & Finish", desc: "We verify panel gaps, alignment with fenders and hood, and overall fit to ensure everything looks factory-perfect." }
      ],
      whyChooseTitle: "Why Choose Car Doctors for Bumper Repair?",
      whyChoosePoints: [
        { title: "Repair When Possible", desc: "We repair bumpers whenever the damage allows, saving you money compared to full replacement." },
        { title: "OEM Replacement Parts", desc: "When replacement is needed, we use OEM-quality parts for a factory fit and finish." },
        { title: "Sensor Expertise", desc: "Modern bumpers house critical safety sensors. We recalibrate every system after repair or replacement." },
        { title: "Perfect Color Match", desc: "Bumpers are color-matched using our computerized paint system for a seamless look." }
      ],
      faqTitle: "Bumper Repair FAQ",
      faqs: [
        { q: "Can a cracked bumper be repaired?", a: "Yes, many cracked plastic bumpers can be repaired using plastic welding and reinforcement techniques. We assess each case to determine the best approach." },
        { q: "How much does bumper repair cost?", a: "Bumper repair starts around $200-$500 depending on damage severity. Full replacement with paint ranges from $500-$1,200. We provide free estimates." },
        { q: "Do you handle parking sensor issues after bumper repair?", a: "Absolutely. We recalibrate all parking sensors, backup cameras, and radar systems after bumper repair or replacement." },
        { q: "How long does bumper repair take?", a: "Simple bumper repairs can be done in 1-2 days. Replacement with full paint typically takes 3-5 business days." }
      ],
      ctaTitle: "Need Bumper Repair in Margate?",
      ctaText: "From minor scuffs to full bumper replacement, Car Doctors handles it all. Get a free estimate today."
    },
    "glass-replacement": {
      title: "Glass & Light Replacement",
      metaTitle: "Auto Glass Replacement Margate FL | Windshield & Light Repair",
      metaDescription: "Auto glass and light replacement in Margate, FL. Windshield, side glass, headlight restoration, LED replacement. Same-day service available. Call (954) 907-2869.",
      heroSubtitle: "Windshield, auto glass, and lighting replacement in Margate, FL",
      intro: "Cracked windshields, broken side windows, and damaged headlights aren't just cosmetic problems — they're safety hazards. At Car Doctors Collision Center, we replace and repair all vehicle glass and lighting components to restore full visibility and safety. We use OEM-quality glass and lighting for a factory-perfect fit and finish.",
      whatWeOffer: "Our Glass & Light Services",
      offerings: [
        "Windshield replacement",
        "Side and rear window replacement",
        "Quarter glass replacement",
        "Headlight restoration and polishing",
        "Headlight assembly replacement",
        "Taillight and brake light replacement",
        "LED and HID light upgrades",
        "Turn signal and fog light repair"
      ],
      processTitle: "Our Glass & Light Process",
      processSteps: [
        { step: "Assessment", desc: "We inspect all damaged glass and lights, checking for additional issues like water intrusion, seal damage, or electrical problems." },
        { step: "Part Sourcing", desc: "We source OEM-quality glass and lighting components that match your vehicle's exact specifications." },
        { step: "Professional Installation", desc: "Our technicians install glass with proper adhesives and seal testing. Lights are wired and aimed correctly." },
        { step: "Calibration", desc: "Vehicles with rain sensors, ADAS cameras, or auto-dimming features are recalibrated after windshield replacement." },
        { step: "Quality Check", desc: "We verify seals, test all lighting functions, and ensure proper headlight aim for safe nighttime driving." }
      ],
      whyChooseTitle: "Why Choose Car Doctors for Glass & Light Replacement?",
      whyChoosePoints: [
        { title: "OEM-Quality Parts", desc: "We use glass and lighting that meets or exceeds factory specifications for safety and fit." },
        { title: "ADAS Calibration", desc: "If your vehicle has forward-facing cameras or rain sensors in the windshield, we handle the required recalibration." },
        { title: "Headlight Restoration", desc: "Cloudy, yellowed headlights reduce visibility. Our restoration service makes them clear and bright again." },
        { title: "Same-Day Available", desc: "Many glass and light replacements can be completed the same day, depending on parts availability." }
      ],
      faqTitle: "Glass & Light FAQ",
      faqs: [
        { q: "Should I repair or replace my windshield?", a: "Small chips (smaller than a quarter) can often be repaired. Larger cracks, chips in the driver's line of sight, or damage near the edges typically require replacement." },
        { q: "Does windshield replacement affect my ADAS?", a: "Yes. If your vehicle has cameras or sensors mounted on or near the windshield, they must be recalibrated after replacement. We handle this as part of the service." },
        { q: "How much does headlight restoration cost?", a: "Headlight restoration (polishing cloudy lenses) typically costs $75-$150 for both headlights. Full headlight assembly replacement varies by vehicle." },
        { q: "Is foggy headlight dangerous?", a: "Yes. Cloudy headlights can reduce your visibility by up to 80% at night. Restoration or replacement is an important safety upgrade." }
      ],
      ctaTitle: "Need Glass or Light Replacement?",
      ctaText: "Don't compromise your visibility and safety. Contact Car Doctors for fast, quality glass and lighting service."
    },
    "insurance-claims": {
      title: "Insurance Claims Assistance",
      metaTitle: "Insurance Claims Help Margate FL | Auto Body Insurance Assistance",
      metaDescription: "We handle your auto insurance claims in Margate, FL. Direct billing, adjuster coordination, claims documentation. All insurers accepted. Call (954) 907-2869.",
      heroSubtitle: "We handle the paperwork so you can focus on what matters",
      intro: "Dealing with insurance after an accident is stressful. At Car Doctors Collision Center, we take that burden off your shoulders. We work directly with your insurance company — filing claims, coordinating with adjusters, documenting damage, and fighting for the quality repairs your vehicle deserves. We accept all insurance carriers and can even help arrange a rental car while your vehicle is being repaired.",
      whatWeOffer: "Our Insurance Services",
      offerings: [
        "Direct billing to all insurance companies",
        "Claims filing and documentation",
        "Insurance adjuster coordination",
        "Supplement requests for hidden damage",
        "Digital photo documentation",
        "Rental car arrangement assistance",
        "Diminished value documentation",
        "Payment plan options for deductibles"
      ],
      processTitle: "Our Insurance Process",
      processSteps: [
        { step: "File Your Claim", desc: "We help you file the initial claim or work with your existing claim number. We know the process inside and out." },
        { step: "Adjuster Meeting", desc: "We coordinate the insurance adjuster's inspection at our shop, presenting documented damage and repair requirements." },
        { step: "Approval & Supplements", desc: "Once approved, we begin repairs. If we discover hidden damage, we file supplements with your insurance for additional coverage." },
        { step: "Quality Repairs", desc: "We complete all approved repairs using OEM methods and parts, never cutting corners to save the insurance company money." },
        { step: "Final Settlement", desc: "We handle all billing directly with your insurance. You only pay your deductible (if applicable) at pickup." }
      ],
      whyChooseTitle: "Why Choose Car Doctors for Insurance Claims?",
      whyChoosePoints: [
        { title: "All Insurers Accepted", desc: "We work with every insurance carrier — State Farm, GEICO, Progressive, Allstate, and all others." },
        { title: "Your Rights Protected", desc: "In Florida, you choose your repair shop — not the insurance company. We fight for quality repairs, not quick fixes." },
        { title: "No Hidden Costs", desc: "We bill your insurance directly. You only pay your deductible. No surprise charges." },
        { title: "15 Years Experience", desc: "With 15 years of insurance claims experience, we know how to get your repairs approved and completed correctly." }
      ],
      faqTitle: "Insurance Claims FAQ",
      faqs: [
        { q: "Do I have to use the shop my insurance recommends?", a: "No. Florida law gives you the right to choose any licensed repair shop. Insurance companies cannot force you to use their preferred shops." },
        { q: "Will you communicate with my insurance company?", a: "Yes. We handle all communication — from initial claim filing to final billing. We coordinate adjuster visits, file supplements for hidden damage, and manage approvals." },
        { q: "What if my insurance tries to use aftermarket parts?", a: "We advocate for OEM-quality parts on every repair. If your policy covers OEM parts, we ensure that's what's used. We can also discuss options if aftermarket parts are specified." },
        { q: "Can you help with my deductible?", a: "While we cannot waive deductibles, we can discuss payment arrangements to make your out-of-pocket costs more manageable." }
      ],
      ctaTitle: "Need Help With Your Insurance Claim?",
      ctaText: "Let Car Doctors handle the insurance hassle. We'll manage your claim from start to finish while delivering quality repairs."
    }
  },
  es: {
    "collision-repair": {
      title: "Reparación de Colisiones",
      metaTitle: "Reparación de Colisiones Margate FL | Car Doctors Collision Center",
      metaDescription: "Reparación de colisiones experta en Margate, FL. Desde choques menores hasta accidentes mayores — técnicos certificados, partes OEM, garantía de por vida. Llame (954) 907-2869.",
      heroSubtitle: "Reparación completa de colisiones para todas las marcas y modelos en Margate, FL",
      intro: "Ya sea que haya tenido un choque menor o una colisión mayor, Car Doctors Collision Center tiene la experiencia y el equipo para restaurar su vehículo a condición pre-accidente. Nuestros técnicos certificados usan métodos de reparación aprobados por fábrica y partes de calidad OEM para asegurar que la seguridad, integridad estructural y apariencia de su vehículo sean completamente restauradas.",
      whatWeOffer: "Nuestros Servicios de Reparación de Colisiones",
      offerings: [
        "Reparaciones completas de estructura y paneles",
        "Reemplazo de parachoques, guardafangos y paneles laterales",
        "Reparación de capó, maletero y puertas",
        "Inspección y reemplazo del sistema de airbag",
        "Reparación de componentes mecánicos después de colisión",
        "Evaluación de daños computarizada",
        "Facturación directa a todas las aseguradoras",
        "Cotizaciones escritas gratuitas"
      ],
      processTitle: "Nuestro Proceso de Reparación de Colisiones",
      processSteps: [
        { step: "Inspección Gratuita", desc: "Realizamos una evaluación visual y computarizada completa de todos los daños por colisión, incluyendo problemas estructurales ocultos." },
        { step: "Cotización Detallada", desc: "Usted recibe una cotización transparente y detallada. Trabajamos directamente con su compañía de seguros para manejar aprobaciones." },
        { step: "Reparación Experta", desc: "Nuestros técnicos certificados reparan su vehículo usando métodos OEM — enderezado de chasis, reemplazo de paneles y soldadura de precisión." },
        { step: "Pintura y Acabado", desc: "Igualamos el color de fábrica usando tecnología computarizada, terminando con una capa clara impecable y resistente a UV." },
        { step: "Control de Calidad", desc: "Cada vehículo reparado pasa por una inspección multipunto para verificar seguridad, ajuste, acabado y función antes de la entrega." }
      ],
      whyChooseTitle: "¿Por Qué Elegir Car Doctors para Reparación de Colisiones?",
      whyChoosePoints: [
        { title: "Técnicos Certificados", desc: "Nuestro equipo está entrenado y certificado en las últimas técnicas de reparación de colisiones para todas las marcas y modelos." },
        { title: "Partes y Pintura OEM", desc: "Usamos partes y materiales de pintura de calidad de fábrica para reparaciones que cumplen estándares del fabricante." },
        { title: "Garantía de Por Vida", desc: "Cada reparación de colisión viene con nuestra garantía de por vida en mano de obra, dándole tranquilidad duradera." },
        { title: "Todas las Aseguradoras", desc: "Trabajamos con todas las compañías de seguros y manejamos el proceso de reclamos para que usted no tenga que hacerlo." }
      ],
      faqTitle: "Preguntas Frecuentes sobre Reparación de Colisiones",
      faqs: [
        { q: "¿Cuánto tiempo tarda la reparación de colisiones?", a: "El tiempo de reparación depende de la extensión del daño. Reparaciones menores pueden tomar 2-3 días, mientras que reparaciones de colisión mayor pueden tomar 1-2 semanas. Proporcionamos un estimado de tiempo antes de comenzar." },
        { q: "¿Mi auto se verá igual después de la reparación?", a: "Absolutamente. Nuestro objetivo es restaurar su vehículo a su condición pre-accidente. Con igualación de color computarizada y técnicos certificados, la reparación será virtualmente indetectable." },
        { q: "¿Tengo que usar el taller que mi seguro recomienda?", a: "No. En Florida, usted tiene el derecho de elegir cualquier taller de reparación que prefiera. No está obligado a usar el taller preferido de la compañía de seguros." },
        { q: "¿Ofrecen garantía en reparaciones de colisión?", a: "¡Sí! Ofrecemos garantía de por vida en toda la mano de obra de reparación de colisiones. Si surge algún problema de nuestra reparación, lo arreglaremos sin cargo." }
      ],
      ctaTitle: "¿Necesita Reparación de Colisiones en Margate?",
      ctaText: "Contacte a Car Doctors Collision Center para una cotización gratis. Restauraremos su vehículo a condición pre-accidente con trabajo de calidad respaldado por nuestra garantía de por vida."
    },
    "frame-straightening": {
      title: "Enderezado de Chasis y Reparación Estructural",
      metaTitle: "Enderezado de Chasis Margate FL | Reparación Estructural de Autos",
      metaDescription: "Enderezado de chasis y reparación estructural de precisión en Margate, FL. Medición computarizada, enderezado hidráulico, garantía de por vida. Llame (954) 907-2869.",
      heroSubtitle: "Reparación estructural y enderezado de chasis de precisión en Margate, FL",
      intro: "El daño al chasis por una colisión puede comprometer la seguridad, alineación y manejo de su vehículo. En Car Doctors Collision Center, usamos sistemas avanzados de medición computarizada y máquinas hidráulicas de chasis para restaurar la estructura de su vehículo a especificaciones exactas de fábrica — al milímetro.",
      whatWeOffer: "Nuestros Servicios de Chasis y Estructura",
      offerings: [
        "Medición de chasis 3D computarizada",
        "Enderezado hidráulico de chasis",
        "Reparación estructural de carrocería monocasco",
        "Reparación de chasis tradicional",
        "Reparación de subchasis y travesaños",
        "Soldadura estructural y refuerzo",
        "Verificación post-reparación de chasis",
        "Verificación de alineación después del trabajo estructural"
      ],
      processTitle: "Nuestro Proceso de Reparación de Chasis",
      processSteps: [
        { step: "Medición Digital", desc: "Usamos medición computarizada de chasis para mapear la estructura de su vehículo contra especificaciones de fábrica e identificar desviaciones." },
        { step: "Evaluación de Daños", desc: "Nuestros técnicos identifican todo el daño estructural, incluyendo problemas ocultos en subchasis, travesaños y puntos de montaje." },
        { step: "Enderezado Hidráulico", desc: "Usando equipo hidráulico de precisión, aplicamos fuerza controlada para devolver el chasis a dimensiones exactas de fábrica." },
        { step: "Soldadura Estructural", desc: "Cuando las secciones necesitan reemplazo, usamos técnicas de soldadura aprobadas por fábrica para mantener la integridad estructural." },
        { step: "Verificación", desc: "Las mediciones post-reparación confirman que el chasis de su vehículo está dentro de las tolerancias de fábrica antes de comenzar el trabajo cosmético." }
      ],
      whyChooseTitle: "¿Por Qué Elegir Car Doctors para Reparación de Chasis?",
      whyChoosePoints: [
        { title: "Equipo Avanzado", desc: "Nuestros sistemas computarizados de medición y enderezado hidráulico entregan precisión al milímetro." },
        { title: "Seguridad Primero", desc: "La integridad del chasis es crítica para la protección en choques. Nunca tomamos atajos en reparaciones estructurales." },
        { title: "Experiencia Certificada", desc: "Nuestros técnicos están entrenados en técnicas de reparación estructural tanto monocasco como de chasis tradicional." },
        { title: "Resultados Documentados", desc: "Proporcionamos mediciones de chasis antes y después para que pueda ver la precisión de nuestro trabajo." }
      ],
      faqTitle: "Preguntas Frecuentes sobre Reparación de Chasis",
      faqs: [
        { q: "¿Cómo sé si mi auto tiene daño de chasis?", a: "Las señales incluyen desgaste desigual de llantas, el auto jalando hacia un lado, puertas o maletero que no cierran bien, y dobleces visibles debajo del vehículo. Ofrecemos inspecciones gratuitas." },
        { q: "¿El daño de chasis es reparable?", a: "En la mayoría de los casos, sí. El equipo moderno de enderezado puede restaurar chasis a especificaciones de fábrica. En casos raros de daño extremo, se puede necesitar reemplazo de secciones." },
        { q: "¿Es seguro manejar un auto después de reparación de chasis?", a: "Cuando es reparado correctamente por técnicos certificados usando el equipo correcto, absolutamente. Verificamos cada reparación contra mediciones de fábrica antes de entregar el vehículo." },
        { q: "¿La reparación de chasis afectará el valor de mi auto?", a: "La reparación profesional de chasis con mediciones documentadas puede preservar el valor de su vehículo. Proporcionamos un reporte completo de la reparación para sus registros." }
      ],
      ctaTitle: "¿Sospecha Daño de Chasis?",
      ctaText: "No maneje con un chasis comprometido. Contacte a Car Doctors Collision Center para una inspección y cotización gratuita."
    },
    "auto-painting": {
      title: "Pintura y Acabado de Carrocería",
      metaTitle: "Pintura de Carrocería Margate FL | Acabado y Igualación de Color",
      metaDescription: "Pintura profesional de carrocería en Margate, FL. Igualación computarizada de color, pintura OEM, capa clara resistente a UV, acabado impecable. Llame (954) 907-2869.",
      heroSubtitle: "Pintura y acabado de calidad de fábrica en Margate, FL",
      intro: "Un trabajo de pintura impecable hace más que restaurar la apariencia de su vehículo — protege contra la corrosión, daño UV y los elementos. Car Doctors Collision Center usa tecnología computarizada de igualación de color y materiales de pintura OEM premium para entregar un acabado indistinguible del original de fábrica. Nuestro sistema de curado infrarrojo asegura un resultado duradero.",
      whatWeOffer: "Nuestros Servicios de Pintura y Acabado",
      offerings: [
        "Repintado completo de vehículo",
        "Igualación computarizada de color",
        "Mezcla de paneles y pintura por zonas",
        "Aplicación y reparación de capa clara",
        "Retoque de rayones y desportilladuras",
        "Acabados metálicos y perlados",
        "Recubrimientos protectores resistentes a UV",
        "Curado de pintura por infrarrojo para durabilidad"
      ],
      processTitle: "Nuestro Proceso de Pintura",
      processSteps: [
        { step: "Análisis de Color", desc: "Usando espectrofotometría computarizada, analizamos el color exacto de su vehículo — considerando edad, exposición al sol y variaciones de fábrica." },
        { step: "Preparación de Superficie", desc: "La preparación correcta es crítica. Lijamos, aplicamos primer y enmascaramos cada superficie para asegurar adhesión perfecta y acabado suave." },
        { step: "Aplicación de Pintura", desc: "Múltiples capas de pintura base se aplican en nuestra cabina de pintura con clima controlado para un acabado consistente de calidad de fábrica." },
        { step: "Capa Clara", desc: "La capa clara premium resistente a UV se aplica para brillo, profundidad y protección a largo plazo contra el sol y los elementos de Florida." },
        { step: "Curado y Pulido", desc: "Nuestro sistema de curado infrarrojo endurece la pintura más rápido y uniformemente. Un pulido final lleva el acabado a brillo de exhibición." }
      ],
      whyChooseTitle: "¿Por Qué Elegir Car Doctors para Pintura de Autos?",
      whyChoosePoints: [
        { title: "Igualación Precisa de Color", desc: "Nuestro sistema computarizado iguala su código de pintura exactamente, incluso considerando envejecimiento y desgaste ambiental." },
        { title: "Cabina con Clima Controlado", desc: "Pintar en un ambiente controlado elimina polvo y contaminación para un resultado impecable." },
        { title: "Protección UV", desc: "El sol de Florida es intenso. Nuestras capas claras resistentes a UV protegen su pintura del desvanecimiento y la oxidación." },
        { title: "Mezcla Perfecta", desc: "Mezclamos paneles adyacentes para que las transiciones de reparación sean invisibles — sin diferencias obvias de color." }
      ],
      faqTitle: "Preguntas Frecuentes sobre Pintura",
      faqs: [
        { q: "¿Cuánto tiempo tarda la pintura de auto?", a: "Una reparación y repintado típico de panel toma 2-3 días. Un repintado completo de vehículo puede tomar 5-7 días hábiles dependiendo del alcance del trabajo." },
        { q: "¿La nueva pintura igualará mi auto exactamente?", a: "Sí. Nuestro sistema computarizado de igualación de color lee el color exacto de su vehículo y formula la pintura para igualar perfectamente, incluso en vehículos más antiguos." },
        { q: "¿Cómo cuido la pintura nueva?", a: "Evite lavar por 2 semanas después de pintar. Después, lave a mano o use lavados sin contacto, y aplique cera o recubrimiento cerámico para protección extra." },
        { q: "¿Arreglan rayones y desportilladuras de pintura?", a: "Absolutamente. Desde desportilladuras menores hasta rayones profundos, ofrecemos pintura de retoque, reparación por zonas y acabado completo de paneles." }
      ],
      ctaTitle: "¿Necesita Pintura de Carrocería en Margate?",
      ctaText: "Ya sea reparación de un panel o un repintado completo, Car Doctors entrega resultados de calidad de fábrica con materiales premium y garantía de por vida."
    },
    "dent-repair": {
      title: "Reparación de Abolladuras y Rayones",
      metaTitle: "Reparación de Abolladuras Margate FL | Remoción de Abolladuras sin Pintura",
      metaDescription: "Reparación profesional de abolladuras y rayones en Margate, FL. Remoción de abolladuras sin pintura (PDR), pulido de rayones, restauración de paneles. Llame (954) 907-2869.",
      heroSubtitle: "Remoción experta de abolladuras y reparación de rayones en Margate, FL",
      intro: "Los golpes de puerta, abolladuras de estacionamiento y rayones le pasan a todos los vehículos. En Car Doctors Collision Center, usamos técnicas de precisión incluyendo remoción de abolladuras sin pintura (PDR) para restaurar la apariencia de su vehículo rápida y económicamente — muchas veces sin necesidad de repintar. Desde abolladuras superficiales hasta rayones profundos, hacemos desaparecer el daño.",
      whatWeOffer: "Nuestros Servicios de Abolladuras y Rayones",
      offerings: [
        "Remoción de abolladuras sin pintura (PDR)",
        "Reparación tradicional de abolladuras con masilla",
        "Eliminación de rayones y pulido",
        "Reparación de rayones profundos y pintura de retoque",
        "Restauración y alisado de paneles",
        "Reparación de daño por granizo",
        "Golpes de puerta y daño de estacionamiento",
        "Reparación de abolladuras por colisión menor"
      ],
      processTitle: "Nuestro Proceso de Reparación de Abolladuras",
      processSteps: [
        { step: "Evaluación de Daños", desc: "Evaluamos el tamaño, profundidad y ubicación de cada abolladura o rayón para determinar el mejor enfoque de reparación." },
        { step: "Selección de Técnica", desc: "Las abolladuras superficiales con pintura intacta son ideales para PDR. Daños más profundos pueden requerir métodos de reparación tradicionales." },
        { step: "Reparación de Precisión", desc: "Usando herramientas especializadas, trabajamos cuidadosamente las abolladuras desde detrás del panel o usamos técnicas de relleno y lijado." },
        { step: "Retoque de Pintura", desc: "Si la pintura fue dañada, aplicamos retoque con color igualado o acabado completo del panel para un resultado perfecto." },
        { step: "Inspección Final", desc: "Inspeccionamos la reparación bajo múltiples ángulos de luz para asegurar que la superficie esté perfectamente lisa y el acabado impecable." }
      ],
      whyChooseTitle: "¿Por Qué Elegir Car Doctors para Reparación de Abolladuras?",
      whyChoosePoints: [
        { title: "Experiencia en PDR", desc: "La remoción de abolladuras sin pintura preserva su pintura de fábrica, manteniendo el valor y acabado de su vehículo." },
        { title: "Entrega Rápida", desc: "Muchas reparaciones de abolladuras y rayones se completan en un día, poniéndolo de vuelta en el camino rápidamente." },
        { title: "Soluciones Económicas", desc: "PDR y reparación menor de rayones cuestan significativamente menos que trabajo de carrocería tradicional y repintado." },
        { title: "Resultados Invisibles", desc: "Nuestro objetivo es una reparación completamente invisible — sin señales de que el daño existió." }
      ],
      faqTitle: "Preguntas Frecuentes sobre Reparación de Abolladuras",
      faqs: [
        { q: "¿Qué es la remoción de abolladuras sin pintura (PDR)?", a: "PDR es una técnica que remueve abolladuras sin dañar la pintura. Se usan herramientas especializadas para empujar suavemente el metal a su forma original desde detrás del panel." },
        { q: "¿Todas las abolladuras se pueden arreglar con PDR?", a: "PDR funciona mejor en abolladuras superficiales a medianas donde la pintura está intacta. Abolladuras muy profundas, con pliegues, o cerca de bordes de panel pueden necesitar reparación tradicional." },
        { q: "¿Cuánto cuesta la reparación de abolladuras?", a: "Abolladuras pequeñas pueden repararse por $75-$150 con PDR. Abolladuras más grandes o reparación de rayones varían según la severidad. Proporcionamos cotizaciones gratuitas." },
        { q: "¿Cuánto tiempo toma la reparación de abolladuras?", a: "Muchas reparaciones PDR toman solo unas horas. La reparación tradicional de abolladuras y rayones típicamente toma 1-2 días dependiendo de la extensión del daño." }
      ],
      ctaTitle: "¿Tiene una Abolladura o Rayón?",
      ctaText: "No deje que las abolladuras y rayones disminuyan la apariencia de su vehículo. Contacte a Car Doctors para una reparación rápida y económica."
    },
    "bumper-repair": {
      title: "Reparación y Reemplazo de Parachoques",
      metaTitle: "Reparación de Parachoques Margate FL | Reemplazo Delantero y Trasero",
      metaDescription: "Reparación y reemplazo de parachoques delanteros y traseros en Margate, FL. Reparación de plástico, recalibración de sensores, partes OEM. Llame (954) 907-2869.",
      heroSubtitle: "Especialistas en reparación de parachoques delanteros y traseros en Margate, FL",
      intro: "Los parachoques son la primera línea de defensa de su vehículo en una colisión, y también son una de las partes más comúnmente dañadas. En Car Doctors Collision Center, reparamos parachoques agrietados, abollados y raspados — o los reemplazamos completamente con partes de calidad OEM. También manejamos la recalibración de sensores y cámaras para vehículos modernos con sistemas de seguridad avanzados.",
      whatWeOffer: "Nuestros Servicios de Parachoques",
      offerings: [
        "Reparación de cubierta de parachoques plástico",
        "Reemplazo de parachoques con partes OEM",
        "Reparación de grietas y agujeros",
        "Eliminación de raspaduras y marcas",
        "Acabado igualado en color",
        "Recalibración de sensores de estacionamiento",
        "Realineación de cámara de reversa",
        "Reparación de barra de refuerzo de parachoques"
      ],
      processTitle: "Nuestro Proceso de Reparación de Parachoques",
      processSteps: [
        { step: "Inspección", desc: "Examinamos el parachoques buscando grietas, daño estructural y problemas de sensores/cámara — además verificamos la barra de refuerzo detrás de la cubierta." },
        { step: "Reparar o Reemplazar", desc: "Para daño reparable, usamos soldadura de plástico y técnicas de relleno. Para daño severo, reemplazamos la cubierta con partes OEM." },
        { step: "Igualación de Color", desc: "Su parachoques se acaba usando igualación computarizada de color para una mezcla perfecta con la pintura existente de su vehículo." },
        { step: "Calibración de Sensores", desc: "Si su vehículo tiene sensores de estacionamiento, cámaras o radar, recalibramos estos sistemas después de reinstalar el parachoques." },
        { step: "Ajuste y Acabado", desc: "Verificamos los espacios entre paneles, alineación con guardafangos y capó, y ajuste general para asegurar que todo luzca perfecto de fábrica." }
      ],
      whyChooseTitle: "¿Por Qué Elegir Car Doctors para Reparación de Parachoques?",
      whyChoosePoints: [
        { title: "Reparamos Cuando es Posible", desc: "Reparamos parachoques siempre que el daño lo permite, ahorrándole dinero comparado con reemplazo completo." },
        { title: "Partes de Reemplazo OEM", desc: "Cuando el reemplazo es necesario, usamos partes de calidad OEM para un ajuste y acabado de fábrica." },
        { title: "Experiencia en Sensores", desc: "Los parachoques modernos albergan sensores de seguridad críticos. Recalibramos cada sistema después de reparación o reemplazo." },
        { title: "Igualación Perfecta de Color", desc: "Los parachoques se igualan en color usando nuestro sistema computarizado de pintura para una apariencia perfecta." }
      ],
      faqTitle: "Preguntas Frecuentes sobre Reparación de Parachoques",
      faqs: [
        { q: "¿Se puede reparar un parachoques agrietado?", a: "Sí, muchos parachoques plásticos agrietados pueden repararse usando técnicas de soldadura de plástico y refuerzo. Evaluamos cada caso para determinar el mejor enfoque." },
        { q: "¿Cuánto cuesta la reparación de parachoques?", a: "La reparación de parachoques comienza alrededor de $200-$500 dependiendo de la severidad del daño. El reemplazo completo con pintura varía de $500-$1,200. Proporcionamos cotizaciones gratuitas." },
        { q: "¿Manejan problemas de sensores de estacionamiento después de reparar el parachoques?", a: "Absolutamente. Recalibramos todos los sensores de estacionamiento, cámaras de reversa y sistemas de radar después de reparación o reemplazo del parachoques." },
        { q: "¿Cuánto tiempo toma la reparación de parachoques?", a: "Reparaciones simples de parachoques pueden hacerse en 1-2 días. El reemplazo con pintura completa típicamente toma 3-5 días hábiles." }
      ],
      ctaTitle: "¿Necesita Reparación de Parachoques en Margate?",
      ctaText: "Desde raspaduras menores hasta reemplazo completo de parachoques, Car Doctors lo maneja todo. Obtenga una cotización gratis hoy."
    },
    "glass-replacement": {
      title: "Reemplazo de Vidrios y Luces",
      metaTitle: "Reemplazo de Vidrios de Auto Margate FL | Parabrisas y Luces",
      metaDescription: "Reemplazo de vidrios y luces de auto en Margate, FL. Parabrisas, vidrios laterales, restauración de faros, reemplazo LED. Servicio el mismo día disponible. Llame (954) 907-2869.",
      heroSubtitle: "Reemplazo de parabrisas, vidrios de auto e iluminación en Margate, FL",
      intro: "Parabrisas agrietados, ventanas laterales rotas y faros dañados no son solo problemas cosméticos — son peligros de seguridad. En Car Doctors Collision Center, reemplazamos y reparamos todos los componentes de vidrio e iluminación del vehículo para restaurar visibilidad y seguridad completa. Usamos vidrios e iluminación de calidad OEM para un ajuste y acabado perfecto de fábrica.",
      whatWeOffer: "Nuestros Servicios de Vidrios y Luces",
      offerings: [
        "Reemplazo de parabrisas",
        "Reemplazo de ventanas laterales y traseras",
        "Reemplazo de vidrios de cuarto",
        "Restauración y pulido de faros",
        "Reemplazo de ensamble de faros",
        "Reemplazo de luces traseras y de freno",
        "Mejoras de luces LED y HID",
        "Reparación de luces direccionales y antiniebla"
      ],
      processTitle: "Nuestro Proceso de Vidrios y Luces",
      processSteps: [
        { step: "Evaluación", desc: "Inspeccionamos todos los vidrios y luces dañados, verificando problemas adicionales como infiltración de agua, daño de sellos o problemas eléctricos." },
        { step: "Búsqueda de Partes", desc: "Buscamos componentes de vidrio e iluminación de calidad OEM que coincidan con las especificaciones exactas de su vehículo." },
        { step: "Instalación Profesional", desc: "Nuestros técnicos instalan vidrios con adhesivos apropiados y prueba de sellado. Las luces se conectan y apuntan correctamente." },
        { step: "Calibración", desc: "Los vehículos con sensores de lluvia, cámaras ADAS o funciones de atenuación automática se recalibran después del reemplazo de parabrisas." },
        { step: "Control de Calidad", desc: "Verificamos sellos, probamos todas las funciones de iluminación y aseguramos el apuntado correcto de faros para conducción nocturna segura." }
      ],
      whyChooseTitle: "¿Por Qué Elegir Car Doctors para Reemplazo de Vidrios y Luces?",
      whyChoosePoints: [
        { title: "Partes de Calidad OEM", desc: "Usamos vidrios e iluminación que cumple o excede las especificaciones de fábrica para seguridad y ajuste." },
        { title: "Calibración ADAS", desc: "Si su vehículo tiene cámaras frontales o sensores de lluvia en el parabrisas, manejamos la recalibración requerida." },
        { title: "Restauración de Faros", desc: "Los faros nublados y amarillentos reducen la visibilidad. Nuestro servicio de restauración los deja claros y brillantes nuevamente." },
        { title: "Mismo Día Disponible", desc: "Muchos reemplazos de vidrios y luces pueden completarse el mismo día, dependiendo de la disponibilidad de partes." }
      ],
      faqTitle: "Preguntas Frecuentes sobre Vidrios y Luces",
      faqs: [
        { q: "¿Debo reparar o reemplazar mi parabrisas?", a: "Las desportilladuras pequeñas (menores que una moneda) a menudo pueden repararse. Grietas más grandes, desportilladuras en la línea de visión del conductor, o daño cerca de los bordes típicamente requieren reemplazo." },
        { q: "¿El reemplazo de parabrisas afecta mi sistema ADAS?", a: "Sí. Si su vehículo tiene cámaras o sensores montados en o cerca del parabrisas, deben recalibrarse después del reemplazo. Manejamos esto como parte del servicio." },
        { q: "¿Cuánto cuesta la restauración de faros?", a: "La restauración de faros (pulido de lentes nublados) típicamente cuesta $75-$150 por ambos faros. El reemplazo completo del ensamble varía según el vehículo." },
        { q: "¿Un faro nublado es peligroso?", a: "Sí. Los faros nublados pueden reducir su visibilidad hasta un 80% de noche. La restauración o reemplazo es una mejora de seguridad importante." }
      ],
      ctaTitle: "¿Necesita Reemplazo de Vidrios o Luces?",
      ctaText: "No comprometa su visibilidad y seguridad. Contacte a Car Doctors para servicio rápido y de calidad de vidrios e iluminación."
    },
    "insurance-claims": {
      title: "Asistencia con Reclamos de Seguro",
      metaTitle: "Ayuda con Reclamos de Seguro Margate FL | Asistencia de Seguros para Carrocería",
      metaDescription: "Manejamos sus reclamos de seguro de auto en Margate, FL. Facturación directa, coordinación con ajustadores, documentación de reclamos. Todas las aseguradoras aceptadas. Llame (954) 907-2869.",
      heroSubtitle: "Manejamos el papeleo para que usted se enfoque en lo que importa",
      intro: "Lidiar con el seguro después de un accidente es estresante. En Car Doctors Collision Center, le quitamos esa carga de encima. Trabajamos directamente con su compañía de seguros — presentando reclamos, coordinando con ajustadores, documentando daños y luchando por las reparaciones de calidad que su vehículo merece. Aceptamos todas las aseguradoras y podemos ayudar a organizar un auto de alquiler mientras se repara su vehículo.",
      whatWeOffer: "Nuestros Servicios de Seguros",
      offerings: [
        "Facturación directa a todas las compañías de seguros",
        "Presentación y documentación de reclamos",
        "Coordinación con ajustadores de seguros",
        "Solicitudes de suplemento por daño oculto",
        "Documentación fotográfica digital",
        "Asistencia para organizar auto de alquiler",
        "Documentación de valor disminuido",
        "Opciones de plan de pago para deducibles"
      ],
      processTitle: "Nuestro Proceso de Seguros",
      processSteps: [
        { step: "Presente su Reclamo", desc: "Le ayudamos a presentar el reclamo inicial o trabajamos con su número de reclamo existente. Conocemos el proceso de principio a fin." },
        { step: "Reunión con Ajustador", desc: "Coordinamos la inspección del ajustador de seguros en nuestro taller, presentando daños documentados y requisitos de reparación." },
        { step: "Aprobación y Suplementos", desc: "Una vez aprobado, comenzamos las reparaciones. Si descubrimos daño oculto, presentamos suplementos a su seguro para cobertura adicional." },
        { step: "Reparaciones de Calidad", desc: "Completamos todas las reparaciones aprobadas usando métodos y partes OEM, nunca tomando atajos para ahorrarle dinero a la aseguradora." },
        { step: "Liquidación Final", desc: "Manejamos toda la facturación directamente con su seguro. Usted solo paga su deducible (si aplica) al recoger." }
      ],
      whyChooseTitle: "¿Por Qué Elegir Car Doctors para Reclamos de Seguro?",
      whyChoosePoints: [
        { title: "Todas las Aseguradoras", desc: "Trabajamos con todas las aseguradoras — State Farm, GEICO, Progressive, Allstate y todas las demás." },
        { title: "Sus Derechos Protegidos", desc: "En Florida, usted elige su taller — no la compañía de seguros. Luchamos por reparaciones de calidad, no arreglos rápidos." },
        { title: "Sin Costos Ocultos", desc: "Facturamos directamente a su seguro. Usted solo paga su deducible. Sin cargos sorpresa." },
        { title: "15 Años de Experiencia", desc: "Con 15 años de experiencia en reclamos de seguros, sabemos cómo obtener sus reparaciones aprobadas y completadas correctamente." }
      ],
      faqTitle: "Preguntas Frecuentes sobre Reclamos de Seguro",
      faqs: [
        { q: "¿Tengo que usar el taller que mi seguro recomienda?", a: "No. La ley de Florida le da el derecho de elegir cualquier taller de reparación con licencia. Las compañías de seguros no pueden obligarlo a usar sus talleres preferidos." },
        { q: "¿Se comunicarán con mi compañía de seguros?", a: "Sí. Manejamos toda la comunicación — desde la presentación inicial del reclamo hasta la facturación final. Coordinamos visitas de ajustadores, presentamos suplementos por daño oculto y gestionamos aprobaciones." },
        { q: "¿Qué pasa si mi seguro quiere usar partes genéricas?", a: "Abogamos por partes de calidad OEM en cada reparación. Si su póliza cubre partes OEM, nos aseguramos de que eso sea lo que se use. También podemos discutir opciones si se especifican partes genéricas." },
        { q: "¿Pueden ayudarme con mi deducible?", a: "Aunque no podemos eliminar deducibles, podemos discutir arreglos de pago para hacer sus gastos de bolsillo más manejables." }
      ],
      ctaTitle: "¿Necesita Ayuda con su Reclamo de Seguro?",
      ctaText: "Deje que Car Doctors maneje la molestia del seguro. Gestionaremos su reclamo de principio a fin mientras entregamos reparaciones de calidad."
    }
  }
};

const serviceSlugs = [
  "collision-repair",
  "frame-straightening",
  "auto-painting",
  "dent-repair",
  "bumper-repair",
  "glass-replacement",
  "insurance-claims"
];

export { serviceSlugs };

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const [, setLocation] = useLocation();

  const content = slug ? serviceDetailContent[language]?.[slug] : null;
  const image = slug ? serviceImages[slug] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (content) {
      document.title = content.metaTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      const originalTitle = "Car Doctors Collision Center | Auto Body Repair Margate FL";
      const originalDesc = metaDesc?.getAttribute("content") || "";
      if (metaDesc) metaDesc.setAttribute("content", content.metaDescription);

      const canonical = document.querySelector('link[rel="canonical"]');
      const originalCanonical = canonical?.getAttribute("href") || "";
      if (canonical && slug) {
        canonical.setAttribute("href", `https://cardoctorsmargate.com/services/${slug}`);
      }

      document.getElementById("service-schema")?.remove();
      document.getElementById("service-faq-schema")?.remove();

      const enContent = serviceDetailContent.en[slug!];
      const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": enContent.title,
        "description": enContent.intro,
        "url": `https://cardoctorsmargate.com/services/${slug}`,
        "provider": {
          "@type": "AutoBodyShop",
          "@id": "https://cardoctorsmargate.com/#organization",
          "name": "Car Doctors Collision Center",
          "telephone": "+1-954-907-2869",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "206 Margate Court, Suite 204",
            "addressLocality": "Margate",
            "addressRegion": "FL",
            "postalCode": "33063",
            "addressCountry": "US"
          }
        },
        "areaServed": {
          "@type": "GeoCircle",
          "geoMidpoint": { "@type": "GeoCoordinates", "latitude": 26.2445, "longitude": -80.2065 },
          "geoRadius": "30"
        },
        "serviceType": enContent.title
      };

      const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": enContent.faqs.map(faq => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a
          }
        }))
      };

      const serviceScript = document.createElement("script");
      serviceScript.type = "application/ld+json";
      serviceScript.id = "service-schema";
      serviceScript.text = JSON.stringify(serviceSchema);
      document.head.appendChild(serviceScript);

      const faqScript = document.createElement("script");
      faqScript.type = "application/ld+json";
      faqScript.id = "service-faq-schema";
      faqScript.text = JSON.stringify(faqSchema);
      document.head.appendChild(faqScript);

      return () => {
        document.title = originalTitle;
        if (metaDesc) metaDesc.setAttribute("content", originalDesc);
        if (canonical) canonical.setAttribute("href", originalCanonical);
        document.getElementById("service-schema")?.remove();
        document.getElementById("service-faq-schema")?.remove();
      };
    }
  }, [content, slug]);

  useEffect(() => {
    if (!content && slug) {
      setLocation("/services");
    }
  }, [content, slug, setLocation]);

  if (!content || !slug) {
    return null;
  }

  const backLabel = language === "en" ? "Back to All Services" : "Volver a Todos los Servicios";
  const callLabel = language === "en" ? "Call" : "Llamar";
  const estimateLabel = language === "en" ? "Get a Free Estimate" : "Obtener Cotización Gratis";

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="relative py-20 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/services" className="inline-flex items-center gap-2 text-primary mb-6 hover-elevate px-2 py-1 rounded-md" data-testid="link-back-services">
              <ArrowLeft className="w-4 h-4" />
              {backLabel}
            </Link>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-4" data-testid="text-service-title">
              {content.title}
            </h1>
            <p className="text-lg text-muted-foreground" data-testid="text-service-subtitle">
              {content.heroSubtitle}
            </p>
          </div>
        </section>

        {image && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 mb-8">
            <div className="rounded-md overflow-hidden">
              <img src={image} alt={content.title} className="w-full h-64 sm:h-80 object-cover" loading="eager" />
            </div>
          </section>
        )}

        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-lg text-muted-foreground leading-relaxed mb-12" data-testid="text-service-intro">
              {content.intro}
            </p>

            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-foreground mb-6">
              {content.whatWeOffer}
            </h2>
            <div className="grid sm:grid-cols-2 gap-3 mb-16">
              {content.offerings.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-md bg-muted/30">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>

            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-foreground mb-8">
              {content.processTitle}
            </h2>
            <div className="space-y-6 mb-16">
              {content.processSteps.map((step, i) => (
                <div key={i} className="flex gap-4" data-testid={`process-step-${i}`}>
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-foreground mb-1">{step.step}</h3>
                    <p className="text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-foreground mb-8">
              {content.whyChooseTitle}
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 mb-16">
              {content.whyChoosePoints.map((point, i) => {
                const icons = [Award, Shield, Star, Clock];
                const Icon = icons[i % icons.length];
                return (
                  <Card key={i} className="p-6" data-testid={`why-point-${i}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-heading font-bold text-foreground">{point.title}</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">{point.desc}</p>
                  </Card>
                );
              })}
            </div>

            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-foreground mb-8">
              {content.faqTitle}
            </h2>
            <div className="space-y-6 mb-16">
              {content.faqs.map((faq, i) => (
                <div key={i} className="border-b pb-6 last:border-b-0" data-testid={`faq-item-${i}`}>
                  <h3 className="font-heading font-bold text-foreground mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading font-bold text-3xl mb-4" data-testid="text-service-cta-title">
              {content.ctaTitle}
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              {content.ctaText}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:954-907-2869">
                <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-service">
                  <Phone className="w-5 h-5" />
                  {callLabel} (954) 907-2869
                </Button>
              </a>
              <Link href="/#contact">
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-estimate-service">
                  {estimateLabel}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
