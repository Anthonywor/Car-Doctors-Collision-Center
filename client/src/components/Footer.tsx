import { Facebook, Instagram, Twitter } from "lucide-react";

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
            <ul className="space-y-2 text-sm">
              <li data-testid="text-footer-address" className="space-y-1">
                <div className="text-muted-foreground mb-2">
                  204 Margate Court<br />Margate, FL 33063
                </div>
                <a href="https://maps.google.com/?q=204+Margate+Court+Margate+FL+33063" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline block" data-testid="link-footer-google-maps">
                  Google Maps
                </a>
                <a href="https://maps.apple.com/?q=204+Margate+Court+Margate+FL+33063" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline block" data-testid="link-footer-apple-maps">
                  Apple Maps
                </a>
                <a href="https://waze.com/ul?q=204+Margate+Court+Margate+FL+33063" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline block" data-testid="link-footer-waze">
                  Waze
                </a>
              </li>
              <li>
                <a href="tel:954-907-2869" className="text-muted-foreground hover:text-foreground" data-testid="text-footer-phone">
                  (954) 907-2869
                </a>
              </li>
              <li>
                <a href="mailto:cardoctorscc@gmail.com" className="text-muted-foreground hover:text-foreground" data-testid="text-footer-email">
                  cardoctorscc@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © {new Date().getFullYear()} Car Doctors Collision Center. All rights reserved. | Licensed & Insured
          </p>
        </div>
      </div>
    </footer>
  );
}
