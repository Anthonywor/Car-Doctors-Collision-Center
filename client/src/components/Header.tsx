import { Phone, Menu, X, MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { useState, useRef, useEffect } from "react";
import logoImage from "@assets/C29FD969-40ED-4AEC-B830-CEAAE7E3B850_1766150828952.png";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "@/lib/language-context";

const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=204+Margate+Court+Margate+FL+33063";

const serviceDropdownItems = {
  en: [
    { label: "Collision Repair", slug: "collision-repair" },
    { label: "Frame Straightening", slug: "frame-straightening" },
    { label: "Auto Body Painting", slug: "auto-painting" },
    { label: "Dent & Scratch Repair", slug: "dent-repair" },
    { label: "Bumper Repair", slug: "bumper-repair" },
    { label: "Glass & Light Replacement", slug: "glass-replacement" },
    { label: "Insurance Claims", slug: "insurance-claims" },
  ],
  es: [
    { label: "Reparación de Colisiones", slug: "collision-repair" },
    { label: "Enderezado de Chasis", slug: "frame-straightening" },
    { label: "Pintura de Carrocería", slug: "auto-painting" },
    { label: "Abolladuras y Rayones", slug: "dent-repair" },
    { label: "Reparación de Parachoques", slug: "bumper-repair" },
    { label: "Vidrios y Luces", slug: "glass-replacement" },
    { label: "Reclamos de Seguro", slug: "insurance-claims" },
  ],
};

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const { language, t } = useLanguage();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const items = serviceDropdownItems[language];

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsMobileServicesOpen(false);
  };

  const scrollToSection = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    closeMenu();
    
    if (location === "/") {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setLocation("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsServicesOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsServicesOpen(false), 150);
  };

  const allServicesLabel = language === "en" ? "All Services" : "Todos los Servicios";

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="hover-elevate rounded-md flex-shrink-0" data-testid="link-logo">
              <img src={logoImage} alt="Car Doctors Collision Center" className="h-16 sm:h-24 w-auto" />
            </Link>
            
            <div className="hidden sm:block w-px h-14 bg-border" />
            
            <div className="hidden sm:flex flex-col gap-1">
              <a href="tel:954-907-2869" className="flex items-center gap-2 text-sm font-semibold text-foreground hover-elevate px-1 py-0.5 rounded-md w-fit" data-testid="link-phone-top">
                <Phone className="w-4 h-4 text-primary" />
                (954) 907-2869
              </a>
              <a 
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover-elevate px-1 py-0.5 rounded-md w-fit"
                data-testid="link-address-top"
              >
                <MapPin className="w-4 h-4 text-primary" />
                206 Margate Court, Suite 204, Margate, FL 33063
              </a>
            </div>
          </div>
          
          <div className="sm:hidden">
            <LanguageToggle />
          </div>
          
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LanguageToggle />
            </div>
            <Button variant="ghost" className="sm:hidden flex items-center gap-2" onClick={() => setIsMenuOpen(!isMenuOpen)} data-testid="button-menu-toggle">
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              <span className="text-sm font-medium">Menu</span>
            </Button>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden sm:flex items-center gap-1" data-testid="nav-desktop">
            <Link href="/" onClick={() => { window.scrollTo(0, 0); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-home">
              {t.nav.home}
            </Link>

            {/* Services Dropdown - Desktop */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md inline-flex items-center gap-1"
                data-testid="link-services"
              >
                {t.nav.services}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <div
                className={`absolute top-full left-0 mt-1 w-64 bg-background border rounded-md shadow-lg py-1 z-[100] transition-all ${isServicesOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                data-testid="dropdown-services"
              >
                <Link
                  href="/services"
                  onClick={() => { window.scrollTo(0, 0); setIsServicesOpen(false); }}
                  className="block px-4 py-2 text-sm font-semibold text-foreground hover-elevate rounded-md mx-1"
                  data-testid="link-all-services"
                >
                  {allServicesLabel}
                </Link>
                <div className="border-t my-1" />
                {items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    onClick={() => { window.scrollTo(0, 0); setIsServicesOpen(false); }}
                    className="block px-4 py-2 text-sm text-foreground hover-elevate rounded-md mx-1"
                    data-testid={`link-service-${item.slug}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <a href="/#gallery" onClick={(e) => scrollToSection(e, "gallery")} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-gallery">
              {t.gallery.title}
            </a>
            <Link href="/about" onClick={() => { window.scrollTo(0, 0); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-about">
              {t.nav.about}
            </Link>
            <Link href="/blog" onClick={() => { window.scrollTo(0, 0); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-blog">
              {t.nav.blog}
            </Link>
            <Link href="/faq" onClick={() => { window.scrollTo(0, 0); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-faq">
              {t.nav.faq}
            </Link>
            <a href="/#contact" onClick={(e) => scrollToSection(e, "contact")} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-contact">
              {t.nav.contact}
            </a>
          </nav>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="flex absolute top-24 left-0 right-0 bg-background border-b p-4 z-50 flex-col items-start gap-1" data-testid="nav-mobile">
              <Link href="/" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md w-full" data-testid="link-home-mobile">
                {t.nav.home}
              </Link>

              {/* Services Dropdown - Mobile */}
              <button
                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md w-full text-left flex items-center justify-between"
                data-testid="button-services-mobile"
              >
                {t.nav.services}
                <ChevronDown className={`w-4 h-4 transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileServicesOpen && (
                <div className="pl-4 w-full" data-testid="dropdown-services-mobile">
                  <Link
                    href="/services"
                    onClick={() => { window.scrollTo(0, 0); closeMenu(); }}
                    className="block text-sm font-semibold text-foreground hover-elevate px-3 py-2 rounded-md"
                    data-testid="link-all-services-mobile"
                  >
                    {allServicesLabel}
                  </Link>
                  {items.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/services/${item.slug}`}
                      onClick={() => { window.scrollTo(0, 0); closeMenu(); }}
                      className="block text-sm text-muted-foreground hover-elevate px-3 py-2 rounded-md"
                      data-testid={`link-service-${item.slug}-mobile`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}

              <a href="/#gallery" onClick={(e) => scrollToSection(e, "gallery")} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md w-full" data-testid="link-gallery-mobile">
                {t.gallery.title}
              </a>
              <Link href="/about" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md w-full" data-testid="link-about-mobile">
                {t.nav.about}
              </Link>
              <Link href="/blog" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md w-full" data-testid="link-blog-mobile">
                {t.nav.blog}
              </Link>
              <Link href="/faq" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md w-full" data-testid="link-faq-mobile">
                {t.nav.faq}
              </Link>
              <a href="/#contact" onClick={(e) => scrollToSection(e, "contact")} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md w-full" data-testid="link-contact-mobile">
                {t.nav.contact}
              </a>
            </nav>
          )}
        </div>
        
        <div className="flex sm:hidden flex-col gap-1 mt-3 pt-3 border-t">
          <a href="tel:954-907-2869" className="flex items-center gap-2 text-sm font-semibold text-foreground hover-elevate px-1 py-0.5 rounded-md w-fit" data-testid="link-phone-mobile">
            <Phone className="w-4 h-4 text-primary" />
            (954) 907-2869
          </a>
          <a 
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover-elevate px-1 py-0.5 rounded-md w-fit"
            data-testid="link-address-mobile"
          >
            <MapPin className="w-4 h-4 text-primary" />
            206 Margate Court, Suite 204, Margate, FL 33063
          </a>
        </div>
      </div>
    </header>
  );
}
