import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Car, 
  Wrench, 
  Paintbrush, 
  CircleDot, 
  Shield, 
  Lightbulb,
  FileCheck,
  Phone
} from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Collision Repair",
    description: "Complete collision repair services for all makes and models. From minor fender benders to major accidents, our certified technicians restore your vehicle to pre-accident condition using factory-approved methods.",
    features: [
      "Full structural repairs",
      "Panel replacement and alignment",
      "Bumper repair and replacement",
      "All makes and models serviced"
    ],
    link: "/blog/common-collision-damage"
  },
  {
    icon: Wrench,
    title: "Frame Straightening & Structural Repair",
    description: "Using computerized frame measuring systems, we detect and repair structural damage down to the millimeter. Our hydraulic frame machines restore your vehicle's frame to exact factory specifications.",
    features: [
      "Digital frame measurement",
      "Hydraulic frame straightening",
      "Unibody and body-on-frame repair",
      "Post-repair verification"
    ],
    link: "/blog/frame-damage-guide"
  },
  {
    icon: Paintbrush,
    title: "Auto Body Painting & Refinishing",
    description: "Factory-matched paint using computerized color-matching technology. Our infrared curing systems ensure a flawless, durable finish that looks like it just rolled off the showroom floor.",
    features: [
      "Computerized color matching",
      "OEM paint quality",
      "Clear coat protection",
      "UV-resistant finishes"
    ],
    link: "/blog/paint-maintenance"
  },
  {
    icon: CircleDot,
    title: "Dent & Scratch Repair",
    description: "From door dings to deep scratches, we restore your vehicle's appearance with precision techniques. Our goal is a seamless repair that's invisible to the eye.",
    features: [
      "Paintless dent repair (PDR)",
      "Scratch removal and buffing",
      "Touch-up painting",
      "Panel resurfacing"
    ],
    link: "/blog/common-collision-damage"
  },
  {
    icon: Shield,
    title: "Bumper Repair & Replacement",
    description: "Front and rear bumper repair for all vehicle types. We repair cracks, dents, and scuffs or replace bumpers with OEM parts when necessary.",
    features: [
      "Plastic bumper repair",
      "Bumper cover replacement",
      "Sensor recalibration",
      "Color-matched refinishing"
    ],
    link: "/blog/common-collision-damage"
  },
  {
    icon: Lightbulb,
    title: "Glass & Light Replacement",
    description: "Windshield, side windows, headlights, and taillights—we replace damaged glass and lighting to restore visibility and safety.",
    features: [
      "Windshield replacement",
      "Side and rear glass",
      "Headlight restoration",
      "LED and standard light replacement"
    ],
    link: "/blog/common-collision-damage"
  },
  {
    icon: FileCheck,
    title: "Insurance Claims Assistance",
    description: "We handle the insurance paperwork so you don't have to. From filing claims to communicating with adjusters, we manage the entire process and fight for quality repairs.",
    features: [
      "Direct insurance billing",
      "Claims documentation",
      "Adjuster coordination",
      "Rental car assistance"
    ],
    link: "/blog/insurance-claims"
  }
];

export default function Services() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-4" data-testid="text-services-title">
                Our Services
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Professional collision repair services in Margate, serving Coral Springs, Coconut Creek, Tamarac, and all of South Florida.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <Card key={index} className="p-6 flex flex-col" data-testid={`card-service-${index}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="font-heading font-bold text-xl text-foreground">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-muted-foreground mb-4 flex-grow">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={service.link}>
                    <Button variant="outline" className="w-full" data-testid={`button-learn-more-${index}`}>
                      Learn More
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading font-bold text-3xl mb-4">
              Why Choose Car Doctors?
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-8 mb-8">
              <div>
                <p className="font-bold text-2xl">Certified</p>
                <p className="text-primary-foreground/80">Technicians</p>
              </div>
              <div>
                <p className="font-bold text-2xl">OEM</p>
                <p className="text-primary-foreground/80">Parts & Paint</p>
              </div>
              <div>
                <p className="font-bold text-2xl">Lifetime</p>
                <p className="text-primary-foreground/80">Warranty</p>
              </div>
              <div>
                <p className="font-bold text-2xl">All</p>
                <p className="text-primary-foreground/80">Insurers Accepted</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:954-907-2869">
                <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-services">
                  <Phone className="w-5 h-5" />
                  Call (954) 907-2869
                </Button>
              </a>
              <Link href="/#contact">
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-estimate-services">
                  Get a Free Estimate
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-bold text-3xl text-center mb-8">
              Serving South Florida
            </h2>
            <p className="text-center text-muted-foreground mb-8">
              Located in Margate, we proudly serve drivers from across Broward County and beyond:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Margate", "Coral Springs", "Coconut Creek", "Tamarac", "North Lauderdale", "Pompano Beach", "Deerfield Beach", "Parkland"].map((city) => (
                <span key={city} className="px-4 py-2 bg-muted rounded-full text-sm font-medium">
                  {city}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
