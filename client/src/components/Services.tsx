import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Wrench, Paintbrush, Hammer, FileText, Sparkles, Settings } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import collisionImg from "../assets/svc-collision.png";
import paintingImg from "../assets/svc-painting.png";
import dentImg from "../assets/svc-dent.png";
import frameImg from "../assets/svc-frame.png";
import insuranceImg from "../assets/svc-insurance.png";
import detailingImg from "../assets/svc-detailing.png";

export default function Services() {
  const { t } = useLanguage();
  
  const services = [
    {
      icon: Wrench,
      title: t.services.collisionRepair,
      description: t.services.collisionRepairDesc,
      image: collisionImg,
      position: "object-[center_30%]"
    },
    {
      icon: Paintbrush,
      title: t.services.autoPainting,
      description: t.services.autoPaintingDesc,
      image: paintingImg,
      position: "object-[center_60%]"
    },
    {
      icon: Hammer,
      title: t.services.dentRemoval,
      description: t.services.dentRemovalDesc,
      image: dentImg,
      position: "object-[center_30%]"
    },
    {
      icon: Settings,
      title: t.services.frameRepair,
      description: t.services.frameRepairDesc,
      image: frameImg,
      position: "object-[center_30%]"
    },
    {
      icon: FileText,
      title: t.whyChooseUs.insurance,
      description: t.whyChooseUs.insuranceDesc,
      image: insuranceImg,
      position: "object-[center_30%]"
    },
    {
      icon: Sparkles,
      title: t.services.detailing,
      description: t.services.detailingDesc,
      image: detailingImg,
      position: "object-[center_45%]"
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4" data-testid="text-services-title">
            {t.services.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-subtitle">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="hover-elevate overflow-hidden" data-testid={`card-service-${index}`}>
              {service.image && (
                <div className="w-full h-40 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className={`w-full h-full object-cover ${service.position}`}
                    loading="lazy"
                  />
                </div>
              )}
              <CardHeader className="gap-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
