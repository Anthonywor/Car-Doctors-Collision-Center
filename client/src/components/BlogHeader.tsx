import { Phone, Menu, X } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function BlogHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" className="font-heading font-bold text-lg text-foreground hover-elevate px-2 py-1 rounded-md truncate" data-testid="link-logo">
            Car Doctors Collision Center
          </Link>
          <Button variant="ghost" className="sm:hidden flex items-center gap-2" onClick={() => setIsMenuOpen(!isMenuOpen)} data-testid="button-menu-toggle">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            <span className="text-sm font-medium">Menu</span>
          </Button>
        </div>

        <nav className={`${isMenuOpen ? 'flex' : 'hidden'} sm:flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-4 sm:pb-0 border-t sm:border-0 pt-4 sm:pt-0`} data-testid="nav-main">
          <Link href="/" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-home">
            Home
          </Link>
          <a href="/#services" onClick={(e) => { e.preventDefault(); window.location.href = '/#services'; setTimeout(() => { const element = document.getElementById('services'); if (element) { const yOffset = -100; const y = element.getBoundingClientRect().top + window.scrollY + yOffset; window.scrollTo({ top: y, behavior: 'smooth' }); } }, 100); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-services">
            Services
          </a>
          <a href="/#gallery" onClick={closeMenu} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-gallery">
            Gallery
          </a>
          <Link href="/about" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-about">
            About
          </Link>
          <Link href="/blog" onClick={() => { window.scrollTo(0, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-blog">
            Blog
          </Link>
          <Link href="/" onClick={() => { setTimeout(() => { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }, 0); closeMenu(); }} className="text-sm text-foreground hover-elevate px-3 py-2 rounded-md" data-testid="link-contact">
            Contact
          </Link>
          <a href="tel:954-907-2869" onClick={closeMenu} className="flex items-center gap-2 text-sm font-semibold text-primary px-3 py-2" data-testid="link-phone">
            <Phone className="w-4 h-4" />
            (954) 907-2869
          </a>
        </nav>
      </div>
    </header>
  );
}
