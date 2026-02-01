import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Award, Clock } from "lucide-react";
import heroVideo from "@/assets/videos/hero-background.mp4";
import { useLanguage } from "@/lib/language-context";

export default function Hero() {
  const { t, language } = useLanguage();
  const [videoLoaded, setVideoLoaded] = useState(false);
  
  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-start justify-center pt-20 overflow-hidden bg-black">
      <video
        autoPlay
        loop
        muted
        playsInline
        onCanPlay={() => setVideoLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6" data-testid="text-hero-title">
          {t.hero.title} {t.hero.subtitle}
        </h1>
        <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
          {t.hero.description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 mt-20">
          <Button size="lg" variant="default" asChild data-testid="button-schedule">
            <a href="#contact">{t.hero.getEstimate}</a>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20" 
            asChild
            data-testid="button-view-work"
          >
            <a href="#gallery">{t.gallery.viewGallery}</a>
          </Button>
        </div>

        <div className="flex flex-wrap gap-4 justify-center items-center">
          <Badge variant="secondary" className="bg-white/20 backdrop-blur-md text-white border-white/30 py-2 px-4" data-testid="badge-licensed">
            <Shield className="w-4 h-4 mr-2" />
            {language === "es" ? "Licenciados y Asegurados" : "Licensed & Insured"}
          </Badge>
          <Badge variant="secondary" className="bg-white/20 backdrop-blur-md text-white border-white/30 py-2 px-4" data-testid="badge-experience">
            <Award className="w-4 h-4 mr-2" />
            {language === "es" ? "20+ Años de Experiencia" : "20+ Years Experience"}
          </Badge>
          <Badge variant="secondary" className="bg-white/20 backdrop-blur-md text-white border-white/30 py-2 px-4" data-testid="badge-estimates">
            <Clock className="w-4 h-4 mr-2" />
            {language === "es" ? "Cotizaciones Gratis" : "Free Estimates"}
          </Badge>
        </div>
      </div>
    </section>
  );
}
