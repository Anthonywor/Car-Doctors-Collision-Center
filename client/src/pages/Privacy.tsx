import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";
import { privacyContent } from "@/lib/translations";

export default function Privacy() {
  const { language } = useLanguage();
  const content = privacyContent[language];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-8" data-testid="text-privacy-title">
            {content.title}
          </h1>
          <p className="text-muted-foreground mb-8">
            <strong>{content.effectiveDate}:</strong> December 5, 2024<br />
            <strong>{content.lastUpdated}:</strong> December 5, 2024
          </p>

          <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.introduction.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.introduction.text}
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.infoCollect.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {content.infoCollect.intro}
              </p>
              <h3 className="font-semibold text-lg text-foreground mb-2">{content.infoCollect.personalTitle}</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                {content.infoCollect.personalItems.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <h3 className="font-semibold text-lg text-foreground mb-2 mt-4">{content.infoCollect.autoTitle}</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                {content.infoCollect.autoItems.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.howWeUse.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {content.howWeUse.intro}
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                {content.howWeUse.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.sharing.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {content.sharing.intro}
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                {content.sharing.items.map((item, i) => (
                  <li key={i}><strong>{item.label}:</strong> {item.text}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.cookies.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.cookies.text}
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.security.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.security.text}
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.retention.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.retention.text}
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.rights.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {content.rights.intro}
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                {content.rights.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                {content.rights.outro}
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.children.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.children.text}
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.changes.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.changes.text}
              </p>
            </section>

            <section>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-4">{content.contactUs.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {content.contactUs.text}
              </p>
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <p className="text-foreground font-semibold">Car Doctors Collision Center</p>
                <p className="text-muted-foreground">206 Margate Court, Suite 204, Margate, FL 33063</p>
                <p className="text-muted-foreground">{language === "en" ? "Phone" : "Teléfono"}: (954) 907-2869</p>
                <p className="text-muted-foreground">{language === "en" ? "Email" : "Correo"}: cardoctorscc@gmail.com</p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
