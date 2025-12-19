import { Phone, Menu, X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="border-b bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 text-sm">
            <a href="tel:954-907-2869" className="flex items-center gap-2 font-semibold text-foreground hover-elevate px-1 py-0.5 rounded-md w-fit" data-testid="link-phone-top">
              <Phone className="w-4 h-4 text-primary" />
              Service: (954) 907-2869
            </a>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=204+Margate+Court+Margate+FL+33063" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover-elevate px-1 py-0.5 rounded-md w-fit"
              data-testid="link-address-top"
            >
              <MapPin className="w-4 h-4 text-primary" />
              204 Margate Court, Margate, FL 33063
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 gap-4">
          <Link href="/" className="font-heading font-bold text-lg text-foreground hover-elevate px-2 py-1 rounded-md truncate" data-testid="link-logo">
            Car Doctors Collision Center
          </Link>
          <Button variant="ghost" className="sm:hidden flex items-center gap-2" onClick={() => setIsMenuOpen(!isMenuOpen)} data-testid="button-menu-toggle">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            <span className="text-sm font-medium">Menu</span>
          </Button>
          
          <nav className={`${isMenuOpen ? 'flex absolute top-full left-0 right-0 bg-background border-b p-4' : 'hidden'} sm:flex sm:static sm:bg-transparent sm:border-0 sm:p-0 flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-1`} data-testid="nav-main">
            <Link href="/" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-home">
              Home
            </Link>
            <Link href="/services" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-services">
              Services
            </Link>
            <a href="/#gallery" onClick={closeMenu} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-gallery">
              Gallery
            </a>
            <Link href="/about" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-about">
              About
            </Link>
            <Link href="/blog" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-blog">
              Blog
            </Link>
            <a href="/#contact" onClick={closeMenu} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-contact">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
