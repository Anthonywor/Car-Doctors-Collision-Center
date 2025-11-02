import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Award, Shield, Clock, Zap } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Certified Technicians",
    description: "I-CAR and ASE certified professionals with ongoing training"
  },
  {
    icon: Shield,
    title: "Lifetime Warranty",
    description: "We stand behind our work with a lifetime guarantee on repairs"
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Most repairs completed within 3-5 business days"
  },
  {
    icon: Zap,
    title: "Insurance Approved",
    description: "Direct billing with all major insurance companies"
  }
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4" data-testid="text-why-title">
            Why Choose Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-why-subtitle">
            Quality repairs you can trust, backed by decades of experience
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
