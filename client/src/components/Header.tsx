import { Phone, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "wouter";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" className="font-heading font-bold text-lg text-foreground hover-elevate px-2 py-1 rounded-md truncate" data-testid="link-logo">
            Car Doctors Collision Center
          </Link>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-menu"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {mobileMenuOpen && (
          <nav className="py-4 border-t" data-testid="nav-mobile">
            <div className="flex flex-col gap-2">
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-mobile-services">
                Services
              </a>
              <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-mobile-gallery">
                Gallery
              </a>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-mobile-about">
                About
              </Link>
              <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-mobile-blog">
                Blog
              </Link>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-mobile-contact">
                Contact
              </a>
              <a href="tel:954-907-2869" className="flex items-center gap-2 text-sm font-semibold text-primary px-3 py-2" data-testid="link-mobile-phone">
                <Phone className="w-4 h-4" />
                (954) 907-2869
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
