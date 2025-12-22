import { Facebook, Instagram, Twitter } from "lucide-react";

const ADDRESS = "204 Margate Court, Margate, FL 33063";

const handleAddressClick = (e: React.MouseEvent) => {
  e.preventDefault();
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  if (isMobile) {
    window.location.href = `geo:0,0?q=${encodeURIComponent(ADDRESS)}`;
  } else {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`, '_blank');
  }
};

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Car Doctors Collision Center</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Professional auto body repair and collision services with over 20 years of excellence.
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
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-sm inline-block" data-testid="link-footer-services">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-sm inline-block" data-testid="link-footer-gallery">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-sm inline-block" data-testid="link-footer-about">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-sm inline-block" data-testid="link-footer-contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" onClick={handleAddressClick} className="hover:text-foreground cursor-pointer" data-testid="link-footer-address">
                  204 Margate Court<br />Margate, FL 33063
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
              © {new Date().getFullYear()} Car Doctors Collision Center. All rights reserved. | Licensed & Insured
            </p>
            <div className="flex gap-4 text-sm">
              <a href="/privacy" className="text-muted-foreground hover:text-foreground" data-testid="link-privacy">
                Privacy Policy
              </a>
              <a href="/accessibility" className="text-muted-foreground hover:text-foreground" data-testid="link-accessibility">
                Accessibility
              </a>
            </div>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Website by{" "}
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
