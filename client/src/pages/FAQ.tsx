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

const faqs = [
  {
    question: "How long does collision repair typically take?",
    answer: "Repair time varies depending on the extent of the damage. Minor repairs like small dents or scratches can be completed in 1-2 days. Moderate damage typically takes 3-5 days. Major collision repairs involving frame work or extensive body damage may take 1-3 weeks. We'll provide you with an accurate timeline after our initial assessment."
  },
  {
    question: "Do you work with all insurance companies?",
    answer: "Yes! We work with all major insurance companies including State Farm, GEICO, Progressive, Allstate, Liberty Mutual, and many more. We handle the claims process directly with your insurance company to make the experience as stress-free as possible for you."
  },
  {
    question: "Will you use OEM (Original Equipment Manufacturer) parts?",
    answer: "We always recommend OEM parts for the best fit and quality. However, we can also use high-quality aftermarket or recycled parts if you prefer or if your insurance policy specifies. We'll discuss all options with you before beginning repairs."
  },
  {
    question: "Do you offer a warranty on your repairs?",
    answer: "Yes! We stand behind our work with a lifetime warranty on all collision repairs for as long as you own your vehicle. This covers workmanship and paint quality, giving you peace of mind that your repair will last."
  },
  {
    question: "Can I get a free estimate?",
    answer: "Absolutely! We offer free estimates for all collision repairs. You can bring your vehicle to our shop at 206 Margate Court, Margate, FL 33063, or submit photos through our website contact form for a preliminary estimate. Call us at (954) 907-2869 to schedule an appointment."
  },
  {
    question: "Do you offer rental car assistance?",
    answer: "Yes, we can help coordinate rental car arrangements through your insurance company. Many policies include rental car coverage during repairs. We work closely with local rental agencies to ensure you have transportation while your vehicle is in our shop."
  },
  {
    question: "What types of vehicles do you repair?",
    answer: "We repair all makes and models of cars, trucks, and SUVs. Our technicians are trained and certified to work on domestic and foreign vehicles, including luxury brands. From Honda to Mercedes, we have the expertise to restore your vehicle to pre-accident condition."
  },
  {
    question: "How do I know if my car has frame damage?",
    answer: "Signs of frame damage include uneven tire wear, doors that don't close properly, visible bending or cracking, and the vehicle pulling to one side. However, frame damage isn't always visible. We use computerized measuring systems to detect even hidden structural damage and ensure your vehicle is safe to drive."
  },
  {
    question: "What should I do immediately after a car accident?",
    answer: "First, ensure everyone's safety and call 911 if needed. Exchange information with the other driver, take photos of the damage and accident scene, and file a police report. Then contact your insurance company to start the claims process. Finally, bring your vehicle to Car Doctors for a thorough assessment and repair estimate."
  },
  {
    question: "Can you match my car's paint color exactly?",
    answer: "Yes! We use computerized paint matching technology to ensure an exact color match with your vehicle's original paint. Our expert painters blend the new paint seamlessly with your existing finish, making the repair virtually undetectable."
  },
  {
    question: "What are your business hours?",
    answer: "We're open Monday through Friday from 8:00 AM to 5:00 PM, and Saturday from 9:00 AM to 1:00 PM. We're closed on Sundays. Feel free to call us at (954) 907-2869 or stop by our shop at 206 Margate Court, Margate, FL 33063."
  },
  {
    question: "Do you provide towing services?",
    answer: "While we don't operate our own tow trucks, we work with trusted local towing companies and can help coordinate getting your vehicle to our shop. Many insurance policies also cover towing after an accident. Contact us and we'll help you arrange transportation for your vehicle."
  }
];

export default function FAQ() {
  const [, setLocation] = useLocation();

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setLocation("/");
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  useEffect(() => {
    document.title = "FAQ - Car Doctors Collision Center | Margate FL Auto Body Shop";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Find answers to frequently asked questions about collision repair, insurance claims, paint matching, and more at Car Doctors Collision Center in Margate, FL.");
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
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-4" data-testid="text-faq-title">
                Frequently Asked Questions
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Find answers to common questions about our collision repair services, insurance claims, and more.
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
                Still Have Questions?
              </h3>
              <p className="text-muted-foreground mb-4">
                We're here to help! Contact us directly and we'll be happy to answer any questions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:954-907-2869" 
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-lg hover-elevate"
                  data-testid="link-faq-call"
                >
                  Call (954) 907-2869
                </a>
                <a 
                  href="/#contact" 
                  onClick={handleContactClick}
                  className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground font-semibold px-6 py-3 rounded-lg hover-elevate"
                  data-testid="link-faq-contact"
                >
                  Send Us a Message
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
