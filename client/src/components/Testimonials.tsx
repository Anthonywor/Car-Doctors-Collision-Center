import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { SiGoogle } from "react-icons/si";
import { useLanguage } from "@/lib/language-context";

const testimonials = [
  {
    name: "Edward Bryant",
    rating: 5,
    text: "Chris has been repairing my personal and business vehicles for over 10 years. He is always fair and generous with his estimates. His work is excellent and his attention to detail is very sharp. He has my business for life!",
  },
  {
    name: "Christopher Ramdath",
    rating: 5,
    text: "The owner of this shop, Chris, is definitely one of the most caring, honest and hard working individuals I have ever met. Chris not only ensured to getting my car fixed in an amazingly quick period, but was open and honest about the cost. He made me feel as if I was his own family and his customer service skills is extraordinary. I would recommend this shop to anyone!",
  },
  {
    name: "Richard R.",
    rating: 5,
    text: "I have used Chris at Car Doctors several times to repair my car and my kid's car. He is absolutely fantastic. He does an amazing job; he does it quick, and he does it at really fair price. I had taken my car to AutoNation collision center first for an estimate, and Chris did the repairs for almost half the price. I will definitely use him again.",
    isLocalGuide: true,
  },
  {
    name: "Larry Moonilal",
    rating: 5,
    text: "Chris went above and beyond on my repair, highly recommend.",
    isLocalGuide: true,
  },
  {
    name: "Dorian Mathis",
    rating: 5,
    text: "I am a repeat customer and I will never take my vehicles to anyone else. The level of professionalism and attention to detail is amazing. Chris has open lines of communication and treats you like family. Thank you again Chris!!!",
  },
  {
    name: "Erika Leiba",
    rating: 5,
    text: "I'm surprised to not see more reviews for this company because they truly deserve them. I brought my brand new Genesis G70, 2026 in after it was scratched by another vehicle while parked. Since the color is Silver with a shimmer finish, I wasn't sure if the paint match would be exact. But Chris and his team exceeded my expectations! The repair came out beautiful and the color match is flawless and literally no difference at all. I'm so pleased with the results. Thank you Chris and everyone at the shop!",
    isLocalGuide: true,
  },
];

export default function Testimonials() {
  const { t, language } = useLanguage();
  
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4" data-testid="text-testimonials-title">
            {t.testimonials.title}
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-lg font-semibold">5.0</span>
            <span className="text-muted-foreground">{language === "es" ? "en Google" : "on Google"}</span>
          </div>
          <a
            href="https://www.google.com/search?q=Car+Doctors+Collision+Center+Margate+FL+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline"
            data-testid="link-google-reviews"
          >
            <SiGoogle className="w-4 h-4" />
            {language === "es" ? "Ver todas las reseñas en Google" : "See all reviews on Google"}
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="h-full" data-testid={`card-testimonial-${index}`}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-semibold text-primary">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm" data-testid={`text-reviewer-${index}`}>{testimonial.name}</p>
                    {testimonial.isLocalGuide && (
                      <p className="text-xs text-muted-foreground">Local Guide</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
