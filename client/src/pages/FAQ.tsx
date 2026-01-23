import { useEffect } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "@/lib/language-context";
import { faqContent } from "@/lib/translations";

export default function FAQ() {
  const [, setLocation] = useLocation();
  const { language, t } = useLanguage();
  const faqs = faqContent[language];

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setLocation("/");
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  useEffect(() => {
    document.title = language === "en" 
      ? "FAQ - Car Doctors Collision Center | Margate FL Auto Body Shop"
      : "Preguntas Frecuentes - Car Doctors Collision Center | Taller de Carrocería Margate FL";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", language === "en"
        ? "Find answers to frequently asked questions about collision repair, insurance claims, paint matching, and more at Car Doctors Collision Center in Margate, FL."
        : "Encuentre respuestas a preguntas frecuentes sobre reparación de colisiones, reclamos de seguros, igualación de pintura y más en Car Doctors Collision Center en Margate, FL."
      );
    }

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };

    const existingScript = document.getElementById("faq-schema");
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement("script");
    script.id = "faq-schema";
    script.type = "application/ld+json";
    script.text = JSON.stringify(faqSchema);
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById("faq-schema");
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [language, faqs]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-4" data-testid="text-faq-title">
                {t.faq.title}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t.faq.subtitle}
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-card border rounded-lg px-6"
                  data-testid={`accordion-faq-${index}`}
                >
                  <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:no-underline py-4" data-testid={`trigger-faq-${index}`}>
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4" data-testid={`content-faq-${index}`}>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-12 p-8 bg-primary/10 rounded-lg text-center" data-testid="section-contact-cta">
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                {t.faq.contactCta}
              </h3>
              <p className="text-muted-foreground mb-4">
                {language === "en" 
                  ? "We're here to help! Contact us directly and we'll be happy to answer any questions."
                  : "¡Estamos aquí para ayudar! Contáctenos directamente y estaremos encantados de responder cualquier pregunta."}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:954-907-2869" 
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-lg hover-elevate"
                  data-testid="link-faq-call"
                >
                  {language === "en" ? "Call" : "Llamar"} (954) 907-2869
                </a>
                <a 
                  href="/#contact" 
                  onClick={handleContactClick}
                  className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground font-semibold px-6 py-3 rounded-lg hover-elevate"
                  data-testid="link-faq-contact"
                >
                  {language === "en" ? "Send Us a Message" : "Envíenos un Mensaje"}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
