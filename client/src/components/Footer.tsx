import { Facebook, Instagram, Twitter } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=204+Margate+Court+Margate+FL+33063";

export default function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Car Doctors Collision Center</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {t.footer.description}
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-9 h-9 rounded-md bg-muted flex items-center justify-center hover-elevate"
                aria-label="Facebook"
                data-testid="link-facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-md bg-muted flex items-center justify-center hover-elevate"
                aria-label="Instagram"
                data-testid="link-instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-md bg-muted flex items-center justify-center hover-elevate"
                aria-label="Twitter"
                data-testid="link-twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.quickLinks}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-sm inline-block" data-testid="link-footer-services">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-sm inline-block" data-testid="link-footer-gallery">
                  {t.gallery.title}
                </a>
              </li>
              <li>
                <a href="/about" className="text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-sm inline-block" data-testid="link-footer-about">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-sm inline-block" data-testid="link-footer-contact">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.contactInfo}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground" data-testid="link-footer-address">
                  206 Margate Court, Suite 204<br />Margate, FL 33063
                </a>
              </li>
              <li>
                <a href="tel:954-907-2869" className="hover:text-foreground" data-testid="text-footer-phone">
                  (954) 907-2869
                </a>
              </li>
              <li>
                <a href="mailto:cardoctorscc@gmail.com" className="hover:text-foreground" data-testid="text-footer-email">
                  cardoctorscc@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground" data-testid="text-copyright">
              © {new Date().getFullYear()} Car Doctors Collision Center. {t.footer.allRights}
            </p>
            <div className="flex gap-4 text-sm">
              <a href="/privacy" className="text-muted-foreground hover:text-foreground" data-testid="link-privacy">
                {t.footer.privacy}
              </a>
              <a href="/accessibility" className="text-muted-foreground hover:text-foreground" data-testid="link-accessibility">
                {t.footer.accessibility}
              </a>
            </div>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            {t.footer.madeBy}{" "}
            <a 
              href="https://www.brandgenmarketing.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-foreground"
              data-testid="link-brandgen"
            >
              BrandGen Marketing & Media
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
