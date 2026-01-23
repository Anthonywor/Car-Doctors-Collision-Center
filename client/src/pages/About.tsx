import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Phone, Shield, Award, Users, Clock } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { aboutPageContent } from "@/lib/translations";

export default function About() {
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const content = aboutPageContent[language];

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
                {content.title}
              </h1>
              <p className="text-lg text-muted-foreground">
                {content.subtitle}
              </p>
            </div>

            <div className="space-y-8">
              <Card className="p-8">
                <h2 className="font-heading font-bold text-2xl text-foreground mb-4" data-testid="text-owner-story">
                  {content.ourStory}
                </h2>
                <div className="space-y-4 text-foreground/90">
                  <p>{content.ourStoryP1}</p>
                  <p>{content.ourStoryP2}</p>
                </div>
              </Card>

              <Card className="p-8">
                <h2 className="font-heading font-bold text-2xl text-foreground mb-4" data-testid="text-family-business">
                  {content.familyBusiness}
                </h2>
                <div className="space-y-4 text-foreground/90">
                  <p>{content.familyP1}</p>
                  <p>{content.familyP2}</p>
                </div>
              </Card>

              <Card className="p-8">
                <h2 className="font-heading font-bold text-2xl text-foreground mb-4" data-testid="text-our-promise">
                  {content.ourPromise}
                </h2>
                <div className="space-y-4 text-foreground/90">
                  <p>{content.promiseP1}</p>
                  <p>
                    {language === "en" 
                      ? <>That's why we offer a <strong>lifetime warranty on all collision repairs</strong>. Safety is our top priority, from structural repairs to final paintwork.</>
                      : <>Por eso ofrecemos una <strong>garantía de por vida en todas las reparaciones de colisión</strong>. La seguridad es nuestra máxima prioridad, desde reparaciones estructurales hasta el trabajo de pintura final.</>
                    }
                  </p>
                  <p className="font-medium text-foreground">{content.promiseP3}</p>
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
                <p className="text-muted-foreground">{content.yearsInBusiness}</p>
              </div>
              <div className="text-center p-6">
                <Users className="w-10 h-10 text-primary mx-auto mb-3" />
                <p className="font-bold text-2xl text-foreground">{content.familyOwned}</p>
                <p className="text-muted-foreground">{content.ownedOperated}</p>
              </div>
              <div className="text-center p-6">
                <Shield className="w-10 h-10 text-primary mx-auto mb-3" />
                <p className="font-bold text-2xl text-foreground">{content.lifetime}</p>
                <p className="text-muted-foreground">{content.repairWarranty}</p>
              </div>
              <div className="text-center p-6">
                <Award className="w-10 h-10 text-primary mx-auto mb-3" />
                <p className="font-bold text-2xl text-foreground">5.0</p>
                <p className="text-muted-foreground">{content.googleRating}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading font-bold text-3xl mb-4">
              {content.readyTitle}
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              {content.readySubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:954-907-2869">
                <Button size="lg" variant="secondary" className="gap-2" data-testid="button-call-about">
                  <Phone className="w-5 h-5" />
                  {content.callCta} (954) 907-2869
                </Button>
              </a>
              <a href="/#contact" onClick={handleContactClick}>
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-estimate-about">
                  {content.getEstimate}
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
