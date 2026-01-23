import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { SiGoogle } from "react-icons/si";
import { useLanguage } from "@/lib/language-context";
import { testimonialsData } from "@/lib/translations";

export default function Testimonials() {
  const { t, language } = useLanguage();
  const testimonials = testimonialsData[language];
  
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
                      <p className="text-xs text-muted-foreground">{language === "es" ? "Guía Local" : "Local Guide"}</p>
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
