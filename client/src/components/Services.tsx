import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Wrench, Paintbrush, Hammer, FileText, Sparkles, Settings } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Collision Repair",
    description: "Complete collision repair services using state-of-the-art equipment and certified techniques to restore your vehicle to pre-accident condition."
  },
  {
    icon: Paintbrush,
    title: "Auto Painting",
    description: "Expert color matching and professional paint application in our climate-controlled booth for a flawless, factory-quality finish."
  },
  {
    icon: Hammer,
    title: "Paintless Dent Removal",
    description: "Quick and affordable dent repair that preserves your original paint, perfect for hail damage and minor dents."
  },
  {
    icon: Settings,
    title: "Frame Straightening",
    description: "Precision frame and unibody repair using computerized measuring systems to ensure proper alignment and safety."
  },
  {
    icon: FileText,
    title: "Insurance Claims",
    description: "We work directly with all major insurance companies to streamline your claim process and minimize your out-of-pocket costs."
  },
  {
    icon: Sparkles,
    title: "Detailing Services",
    description: "Professional interior and exterior detailing to make your vehicle look showroom-new after repairs are complete."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4" data-testid="text-services-title">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-subtitle">
            Comprehensive auto body repair solutions backed by certified technicians and lifetime warranty
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-service-${index}`}>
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
