import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Award, Shield, Clock, Zap } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import certifiedImg from "../assets/why-certified.png";
import warrantyImg from "../assets/why-warranty.png";
import qualityImg from "../assets/why-quality.png";
import insuranceImg from "../assets/why-insurance.jpg";

export default function WhyChooseUs() {
  const { t } = useLanguage();
  
  const features = [
    {
      icon: Award,
      title: t.whyChooseUs.certified,
      description: t.whyChooseUs.certifiedDesc,
      image: certifiedImg,
      position: "object-[center_30%]"
    },
    {
      icon: Shield,
      title: t.whyChooseUs.warranty,
      description: t.whyChooseUs.warrantyDesc,
      image: warrantyImg,
      position: "object-[center_45%]"
    },
    {
      icon: Clock,
      title: t.whyChooseUs.quality,
      description: t.whyChooseUs.qualityDesc,
      image: qualityImg,
      position: "object-[center_55%]"
    },
    {
      icon: Zap,
      title: t.whyChooseUs.insurance,
      description: t.whyChooseUs.insuranceDesc,
      image: insuranceImg,
      position: "object-[center_30%]"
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
            <Card key={index} className="text-center overflow-hidden" data-testid={`card-feature-${index}`}>
              <div className="w-full h-40 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className={`w-full h-full object-cover ${feature.position}`}
                  loading="lazy"
                />
              </div>
              <CardHeader className="items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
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
