import { Phone, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16 gap-4">
          <Link href="/" className="font-heading font-bold text-lg text-foreground hover-elevate px-2 py-1 rounded-md truncate" data-testid="link-logo">
            Car Doctors Collision Center
          </Link>
        </div>

        <nav className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 sm:pb-0 border-t sm:border-0 pt-4 sm:pt-0" data-testid="nav-main">
          <Link href="/" onClick={() => window.scrollTo(0, 0)} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-home">
            Home
          </Link>
          <a href="#services" onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-services">
            Services
          </a>
          <a href="#gallery" className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-gallery">
            Gallery
          </a>
          <Link href="/about" onClick={() => window.scrollTo(0, 0)} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-about">
            About
          </Link>
          <Link href="/blog" onClick={() => window.scrollTo(0, 0)} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-blog">
            Blog
          </Link>
          <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-contact">
            Contact
          </a>
          <a href="tel:954-907-2869" className="flex items-center gap-2 text-sm font-semibold text-primary px-3 py-2" data-testid="link-phone">
            <Phone className="w-4 h-4" />
            (954) 907-2869
          </a>
        </nav>
      </div>
    </header>
  );
}
