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
import { useLanguage } from "@/lib/language-context";
import { servicesPageContent } from "@/lib/translations";

const serviceIcons = [Car, Wrench, Paintbrush, CircleDot, Shield, Lightbulb, FileCheck];
const serviceLinks = [
  "/blog/common-collision-damage",
  "/blog/frame-damage-guide",
  "/blog/paint-maintenance",
  "/blog/common-collision-damage",
  "/blog/common-collision-damage",
  "/blog/common-collision-damage",
  "/blog/insurance-claims"
];

export default function Services() {
  const { language, t } = useLanguage();
  const content = servicesPageContent[language];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-4" data-testid="text-services-title">
                {t.services.title}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {content.heroSubtitle}
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {content.services.map((service, index) => {
                const Icon = serviceIcons[index];
                return (
                  <Card key={index} className="p-6 flex flex-col" data-testid={`card-service-${index}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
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
                    <Link href={serviceLinks[index]}>
                      <Button variant="outline" className="w-full" data-testid={`button-learn-more-${index}`}>
                        {content.learnMore}
                      </Button>
                    </Link>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading font-bold text-3xl mb-4">
              {content.whyChoose}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-8 mb-8">
              <div>
                <p className="font-bold text-2xl">{content.certified}</p>
                <p className="text-primary-foreground/80">{content.technicians}</p>
              </div>
              <div>
                <p className="font-bold text-2xl">{content.oem}</p>
                <p className="text-primary-foreground/80">{content.partsAndPaint}</p>
              </div>
              <div>
                <p className="font-bold text-2xl">{content.lifetime}</p>
                <p className="text-primary-foreground/80">{content.warranty}</p>
              </div>
              <div>
                <p className="font-bold text-2xl">{content.all}</p>
                <p className="text-primary-foreground/80">{content.insurersAccepted}</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:954-907-2869">
                <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-services">
                  <Phone className="w-5 h-5" />
                  {content.callCta} (954) 907-2869
                </Button>
              </a>
              <Link href="/#contact">
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-estimate-services">
                  {content.getEstimateCta}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-bold text-3xl text-center mb-8">
              {content.servingSouthFlorida}
            </h2>
            <p className="text-center text-muted-foreground mb-8">
              {content.servingIntro}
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
