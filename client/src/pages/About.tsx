import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Phone, Shield, Award, Users, Clock } from "lucide-react";

export default function About() {
  const [, setLocation] = useLocation();

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setLocation("/");
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-4" data-testid="text-about-title">
                About Car Doctors Collision Center
              </h1>
              <p className="text-lg text-muted-foreground">
                Family-owned. Quality-driven. Serving South Florida for 15 years.
              </p>
            </div>

            <div className="space-y-8">
              <Card className="p-8">
                <h2 className="font-heading font-bold text-2xl text-foreground mb-4" data-testid="text-owner-story">
                  Our Story
                </h2>
                <div className="space-y-4 text-foreground/90">
                  <p>
                    I started in the auto body and collision repair industry at 21 years old. Cars always fascinated me, especially the painting process—the detail, the precision, the craftsmanship. Auto painting is art. When it's done right, it restores both the vehicle and the owner's confidence.
                  </p>
                  <p>
                    I moved into collision repair because safety became personal to me. After starting my own family, I knew every vehicle leaving my shop had to protect the people inside it.
                  </p>
                </div>
              </Card>

              <Card className="p-8">
                <h2 className="font-heading font-bold text-2xl text-foreground mb-4" data-testid="text-family-business">
                  Family-Owned & Operated
                </h2>
                <div className="space-y-4 text-foreground/90">
                  <p>
                    Car Doctors Collision Center is family-owned and operated. My father works alongside me and helps run the business every day. That family mindset shapes how we treat our customers and how we repair their vehicles.
                  </p>
                  <p>
                    We have proudly operated from the same location for 15 years, serving drivers throughout Margate and the surrounding South Florida area. Our reputation is built on experience, accountability, and quality repairs done the right way.
                  </p>
                </div>
              </Card>

              <Card className="p-8">
                <h2 className="font-heading font-bold text-2xl text-foreground mb-4" data-testid="text-our-promise">
                  Our Promise
                </h2>
                <div className="space-y-4 text-foreground/90">
                  <p>
                    Our goal is simple. When you've been in an accident, your vehicle should be returned to pre-loss condition. No shortcuts. No compromises.
                  </p>
                  <p>
                    That's why we offer a <strong>lifetime warranty on all collision repairs</strong>. Safety is our top priority, from structural repairs to final paintwork.
                  </p>
                  <p className="font-medium text-foreground">
                    When your vehicle's safety, appearance, and value matter, trust Car Doctors Collision Center.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="text-center p-6">
                <Clock className="w-10 h-10 text-primary mx-auto mb-3" />
                <p className="font-bold text-2xl text-foreground">15+</p>
                <p className="text-muted-foreground">Years in Business</p>
              </div>
              <div className="text-center p-6">
                <Users className="w-10 h-10 text-primary mx-auto mb-3" />
                <p className="font-bold text-2xl text-foreground">Family</p>
                <p className="text-muted-foreground">Owned & Operated</p>
              </div>
              <div className="text-center p-6">
                <Shield className="w-10 h-10 text-primary mx-auto mb-3" />
                <p className="font-bold text-2xl text-foreground">Lifetime</p>
                <p className="text-muted-foreground">Repair Warranty</p>
              </div>
              <div className="text-center p-6">
                <Award className="w-10 h-10 text-primary mx-auto mb-3" />
                <p className="font-bold text-2xl text-foreground">5.0</p>
                <p className="text-muted-foreground">Google Rating</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading font-bold text-3xl mb-4">
              Ready to Get Your Vehicle Repaired?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Contact us today for a free estimate. We'll restore your vehicle to pre-accident condition with quality workmanship backed by our lifetime warranty.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:954-907-2869">
                <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-about">
                  <Phone className="w-5 h-5" />
                  Call (954) 907-2869
                </Button>
              </a>
              <a href="/#contact" onClick={handleContactClick}>
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-estimate-about">
                  Get a Free Estimate
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
