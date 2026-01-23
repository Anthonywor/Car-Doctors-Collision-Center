import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Award, Shield, Clock, Zap } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function WhyChooseUs() {
  const { t } = useLanguage();
  
  const features = [
    {
      icon: Award,
      title: t.whyChooseUs.certified,
      description: t.whyChooseUs.certifiedDesc
    },
    {
      icon: Shield,
      title: t.whyChooseUs.warranty,
      description: t.whyChooseUs.warrantyDesc
    },
    {
      icon: Clock,
      title: t.whyChooseUs.quality,
      description: t.whyChooseUs.qualityDesc
    },
    {
      icon: Zap,
      title: t.whyChooseUs.insurance,
      description: t.whyChooseUs.insuranceDesc
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4" data-testid="text-why-title">
            {t.whyChooseUs.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-why-subtitle">
            {t.whyChooseUs.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center" data-testid={`card-feature-${index}`}>
              <CardHeader className="items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
