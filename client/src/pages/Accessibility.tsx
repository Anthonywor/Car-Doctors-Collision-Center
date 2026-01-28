import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";
import { accessibilityContent } from "@/lib/translations";

export default function Accessibility() {
  const { language } = useLanguage();
  const content = accessibilityContent[language];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-8" data-testid="text-accessibility-title">
            {content.title}
          </h1>
          <p className="text-muted-foreground mb-8">
            <strong>{content.lastUpdated}:</strong> December 5, 2024
          </p>

          <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.commitment.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.commitment.text}
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.standards.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.standards.text}
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.measures.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {content.measures.intro}
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                {content.measures.items.map((item, i) => (
                  <li key={i}><strong>{item.label}:</strong> {item.text}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.limitations.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.limitations.text}
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.alternatives.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {content.alternatives.intro}
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                {content.alternatives.items.map((item, i) => (
                  <li key={i}><strong>{item.label}:</strong> {item.text}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.feedback.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.feedback.intro}
              </p>
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <p className="text-foreground font-semibold">Car Doctors Collision Center</p>
                <p className="text-muted-foreground">206 Margate Court, Suite 204, Margate, FL 33063</p>
                <p className="text-muted-foreground">{language === "en" ? "Phone" : "Teléfono"}: (954) 907-2869</p>
                <p className="text-muted-foreground">{language === "en" ? "Email" : "Correo"}: cardoctorscc@gmail.com</p>
              </div>
              <p className="text-muted-foreground leading-relaxed mt-4">
                {content.feedback.outro}
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.ongoing.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.ongoing.text}
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
