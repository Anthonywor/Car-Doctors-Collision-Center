import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";

const before2 = "/attached_assets/2018-Toyota-Camry-Collision-Repair_1764809855426.jpg";
const after2 = "/attached_assets/2018-toyota-camry-collision-repair-margate-florida_1764810047822.jpg";
const before3 = "/attached_assets/2009-scion-xb-collision-repair-margate-florida_1764810364079.jpg";
const after3 = "/attached_assets/2009-scion-xb-collision-repair-margate-florida-usa_1764810777217.jpg";

const before1 = "/attached_assets/C84E310A-FFFC-49A3-B97E-044FED72F82D-preview_1764808505029.JPG";
const after1 = "/attached_assets/52A1A7E7-BD94-4D6D-9C5A-00D976D78228-preview_1764808505030.JPG";

const before4 = "/attached_assets/1989-Chevy-AS-Collision-Repair-margate-Florida_1765412780335.jpg";
const after4 = "/attached_assets/1989-Chevy-SS-Collision-repair-margate-florida-fl_1765412780335.jpg";

const before5 = "/attached_assets/2024-Toyota-rav-4-collision-repair-margate-florida_1765413470720.jpg";
const after5 = "/attached_assets/2024-toyota-rav4-collision-repair-margate-florida-fl_1765413470719.jpg";

const galleryItems = [
  { before: before1, after: after1, service: "Collision Repair", vehicle: "2015 Toyota Corolla" },
  { before: before2, after: after2, service: "Collision Repair", vehicle: "2018 Toyota Camry" },
  { before: before3, after: after3, service: "Collision Repair", vehicle: "2009 Scion XB" },
  { before: before4, after: after4, service: "Full Restoration", vehicle: "1989 Chevy SS" },
  { before: before5, after: after5, service: "Collision Repair", vehicle: "2024 Toyota RAV4" }
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [showBefore, setShowBefore] = useState(true);
  const { t } = useLanguage();

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    setShowBefore(true);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryItems.length);
      setShowBefore(true);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + galleryItems.length) % galleryItems.length);
      setShowBefore(true);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4" data-testid="text-gallery-title">
            {t.gallery.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-gallery-subtitle">
            {t.gallery.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <Card 
              key={index} 
              className="overflow-hidden hover-elevate cursor-pointer group"
              onClick={() => openLightbox(index)}
              data-testid={`card-gallery-${index}`}
            >
              <div className="relative aspect-[4/3]">
                <img 
                  src={item.before} 
                  alt={`Before ${item.service}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" data-testid={`badge-service-${index}`}>{item.service}</Badge>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-semibold">
                    Click to view repair
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-muted-foreground" data-testid={`text-vehicle-${index}`}>{item.vehicle}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={selectedImage !== null} onOpenChange={closeLightbox}>
        <DialogContent className="max-w-4xl p-0">
          {selectedImage !== null && (
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 z-10 bg-black/50 text-white hover:bg-black/70"
                onClick={closeLightbox}
                data-testid="button-close-lightbox"
              >
                <X className="w-5 h-5" />
              </Button>

              <div className="relative aspect-[4/3]">
                <img 
                  src={showBefore ? galleryItems[selectedImage].before : galleryItems[selectedImage].after}
                  alt={showBefore ? "Before repair" : "After repair"}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="text-sm" data-testid="badge-lightbox-service">
                    {galleryItems[selectedImage].service}
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  <Button
                    variant={showBefore ? "default" : "secondary"}
                    size="sm"
                    onClick={() => setShowBefore(true)}
                    data-testid="button-show-before"
                  >
                    {t.gallery.before}
                  </Button>
                  <Button
                    variant={!showBefore ? "default" : "secondary"}
                    size="sm"
                    onClick={() => setShowBefore(false)}
                    data-testid="button-show-after"
                  >
                    {t.gallery.after}
                  </Button>
                </div>
              </div>

              <div className="p-4 bg-card border-t">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold" data-testid="text-lightbox-vehicle">{galleryItems[selectedImage].vehicle}</p>
                    <p className="text-sm text-muted-foreground">
                      Image {selectedImage + 1} of {galleryItems.length}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={prevImage}
                      data-testid="button-prev-image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={nextImage}
                      data-testid="button-next-image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
