import { useLanguage } from "@/lib/language-context";
import allInsurersImage from "@/assets/insurance-logos/all-insurers.png";

export default function InsurancePartners() {
  const { language } = useLanguage();

  return (
    <section className="py-16 bg-white" data-testid="section-insurance-partners">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          {language === "es" ? "Aceptamos Todas las Aseguradoras" : "We Accept All Insurance"}
        </h2>
        <p className="text-muted-foreground mb-8">
          {language === "es"
            ? "Trabajamos con todas las compañías de seguros principales para hacer su reparación lo más fácil posible"
            : "We work with all major insurance providers to make your repair as easy as possible"}
        </p>
        <img
          src={allInsurersImage}
          alt="Insurance partners: State Farm, GEICO, Progressive, Allstate, USAA, Farmers, Ocean Harbor"
          className="w-full max-w-3xl mx-auto"
          data-testid="img-insurance-logos"
        />
      </div>
    </section>
  );
}
