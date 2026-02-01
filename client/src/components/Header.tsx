import { Phone, Menu, X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import logoImage from "@assets/C29FD969-40ED-4AEC-B830-CEAAE7E3B850_1766150828952.png";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "@/lib/language-context";

const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=204+Margate+Court+Margate+FL+33063";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const { t } = useLanguage();

  const closeMenu = () => setIsMenuOpen(false);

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
          
          {/* Mobile: Language toggle centered between logo and menu */}
          <div className="sm:hidden">
            <LanguageToggle />
          </div>
          
          <div className="flex items-center gap-2">
            {/* Desktop: Language toggle next to nav */}
            <div className="hidden sm:block">
              <LanguageToggle />
            </div>
            <Button variant="ghost" className="sm:hidden flex items-center gap-2" onClick={() => setIsMenuOpen(!isMenuOpen)} data-testid="button-menu-toggle">
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              <span className="text-sm font-medium">Menu</span>
            </Button>
          </div>
          
          <nav className={`${isMenuOpen ? 'flex absolute top-24 left-0 right-0 bg-background border-b p-4 z-50' : 'hidden'} sm:flex sm:static sm:bg-transparent sm:border-0 sm:p-0 flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-1`} data-testid="nav-main">
            <Link href="/" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-home">
              {t.nav.home}
            </Link>
            <Link href="/services" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-services">
              {t.nav.services}
            </Link>
            <a href="/#gallery" onClick={(e) => scrollToSection(e, "gallery")} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-gallery">
              {t.gallery.title}
            </a>
            <Link href="/about" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-about">
              {t.nav.about}
            </Link>
            <Link href="/blog" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-blog">
              {t.nav.blog}
            </Link>
            <Link href="/faq" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-faq">
              {t.nav.faq}
            </Link>
            <a href="/#contact" onClick={(e) => scrollToSection(e, "contact")} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-contact">
              {t.nav.contact}
            </a>
          </nav>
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
