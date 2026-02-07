import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import InsurancePartners from "@/components/InsurancePartners";
import NewsletterSignup from "@/components/NewsletterSignup";
import NewsletterBar from "@/components/NewsletterBar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <NewsletterBar />
        <WhyChooseUs />
        <Services />
        <Testimonials />
        <Gallery />
        <InsurancePartners />
        <ContactSection />
        <NewsletterSignup />
      </main>
      <Footer />
    </div>
  );
}
