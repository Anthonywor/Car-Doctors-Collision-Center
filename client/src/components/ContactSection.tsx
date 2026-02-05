import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { PhotoUploader } from "./PhotoUploader";
import ReactGA from "react-ga4";
import { useLanguage } from "@/lib/language-context";

import stateFarmLogo from "@/assets/insurance-logos/state-farm.png";
import geicoLogo from "@/assets/insurance-logos/geico.png";
import progressiveLogo from "@/assets/insurance-logos/progressive.png";
import allstateLogo from "@/assets/insurance-logos/allstate.png";
import usaaLogo from "@/assets/insurance-logos/usaa.png";
import farmersLogo from "@/assets/insurance-logos/farmers.png";
import oceanHarborLogo from "@/assets/insurance-logos/ocean-harbor.png";

const insurers = [
  { name: "State Farm", logo: stateFarmLogo, url: "https://www.statefarm.com" },
  { name: "GEICO", logo: geicoLogo, url: "https://www.geico.com" },
  { name: "Progressive", logo: progressiveLogo, url: "https://www.progressive.com" },
  { name: "Allstate", logo: allstateLogo, url: "https://www.allstate.com" },
  { name: "USAA", logo: usaaLogo, url: "https://www.usaa.com" },
  { name: "Farmers", logo: farmersLogo, url: "https://www.farmers.com" },
  { name: "Ocean Harbor", logo: oceanHarborLogo, url: "https://www.oceanharbor.com" },
];

const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=204+Margate+Court+Margate+FL+33063";

export default function ContactSection() {
  const { toast } = useToast();
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    service: "",
    message: ""
  });
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [vinImage, setVinImage] = useState<string[]>([]);

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData & { images: string[]; vinImage: string | null }) => {
      return apiRequest("POST", "/api/contact", {
        name: data.name,
        email: data.email,
        phone: data.phone,
        vehicle: data.vehicle,
        service: data.service,
        message: data.message,
        images: data.images,
        vinImage: data.vinImage
      });
    },
    onSuccess: () => {
      ReactGA.event({
        category: "Lead",
        action: "Form Submission",
        label: "Contact Form"
      });
      toast({
        title: t.contact.successTitle,
        description: t.contact.successMessage,
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        vehicle: "",
        service: "",
        message: ""
      });
      setUploadedImages([]);
      setVinImage([]);
    },
    onError: () => {
      toast({
        title: t.contact.errorTitle,
        description: t.contact.errorMessage,
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate({ 
      ...formData, 
      images: uploadedImages, 
      vinImage: vinImage.length > 0 ? vinImage[0] : null 
    });
  };

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4" data-testid="text-contact-title">
            {t.contact.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-contact-subtitle">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>{language === "es" ? "Solicitar Cotización" : "Request an Estimate"}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">{t.contact.name}</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      required
                      disabled={submitMutation.isPending}
                      data-testid="input-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{t.contact.email}</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      required
                      disabled={submitMutation.isPending}
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t.contact.phone}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                      required
                      disabled={submitMutation.isPending}
                      data-testid="input-phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vehicle">{language === "es" ? "Vehículo (Año/Marca/Modelo)" : "Vehicle (Year/Make/Model)"}</Label>
                    <Input
                      id="vehicle"
                      value={formData.vehicle}
                      onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                      placeholder="2022 Honda Accord"
                      required
                      disabled={submitMutation.isPending}
                      data-testid="input-vehicle"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service">{language === "es" ? "Servicio Necesario" : "Service Needed"}</Label>
                  <Select 
                    value={formData.service} 
                    onValueChange={(value) => setFormData({ ...formData, service: value })}
                    disabled={submitMutation.isPending}
                  >
                    <SelectTrigger id="service" data-testid="select-service">
                      <SelectValue placeholder={language === "es" ? "Seleccione un servicio" : "Select a service"} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="collision">{t.services.collisionRepair}</SelectItem>
                      <SelectItem value="painting">{t.services.autoPainting}</SelectItem>
                      <SelectItem value="dent">{t.services.dentRemoval}</SelectItem>
                      <SelectItem value="frame">{t.services.frameRepair}</SelectItem>
                      <SelectItem value="insurance">{t.whyChooseUs.insurance}</SelectItem>
                      <SelectItem value="other">{language === "es" ? "Otro" : "Other"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">{language === "es" ? "Descripción del Daño" : "Damage Description"}</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={language === "es" ? "Por favor describa el daño a su vehículo..." : "Please describe the damage to your vehicle..."}
                    rows={4}
                    required
                    disabled={submitMutation.isPending}
                    data-testid="input-message"
                  />
                </div>

                <div className="space-y-2">
                  <Label>{t.contact.uploadVin}</Label>
                  <p className="text-sm text-muted-foreground">{t.contact.uploadVinDesc}</p>
                  <PhotoUploader
                    maxFiles={1}
                    onImagesChange={setVinImage}
                    disabled={submitMutation.isPending}
                    uploadedImages={vinImage}
                  />
                </div>

                <div className="space-y-2">
                  <Label>{t.contact.uploadPhotos}</Label>
                  <PhotoUploader
                    maxFiles={5}
                    onImagesChange={setUploadedImages}
                    disabled={submitMutation.isPending}
                    uploadedImages={uploadedImages}
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full sm:w-auto" 
                  disabled={submitMutation.isPending}
                  data-testid="button-submit"
                >
                  {submitMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t.contact.sending}
                    </>
                  ) : (
                    language === "es" ? "Solicitar Cotización Gratis" : "Request Free Estimate"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{t.footer.contactInfo}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">{t.common.address}</p>
                    <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline" data-testid="link-address">
                      206 Margate Court, Suite 204<br />
                      Margate, FL 33063
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">{t.common.phone}</p>
                    <a href="tel:954-907-2869" className="text-sm text-primary hover:underline" data-testid="text-phone">
                      (954) 907-2869
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">{t.common.email}</p>
                    <a href="mailto:cardoctorscc@gmail.com" className="text-sm text-primary hover:underline" data-testid="text-email">
                      cardoctorscc@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">{t.footer.hours}</p>
                    <div className="text-sm text-muted-foreground" data-testid="text-hours">
                      <p>{t.footer.hoursWeekday}</p>
                      <p>{t.footer.hoursSaturday}</p>
                      <p>{t.footer.hoursSunday}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{language === "es" ? "Aceptamos" : "We Accept"}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div 
                  className="w-full mx-auto"
                  style={{ maxWidth: '1100px', padding: '32px 16px' }}
                >
                  <p className="text-sm text-muted-foreground mb-6 text-center">
                    {language === "es" ? "Trabajamos con todas las compañías de seguros principales" : "We work with all major insurance providers"}
                  </p>
                  <div className="insurance-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 md:gap-8">
                    {insurers.map((insurer) => (
                      <a
                        key={insurer.name}
                        href={insurer.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center hover:opacity-70 transition-opacity"
                        style={{ minHeight: '110px' }}
                        data-testid={`link-insurance-${insurer.name.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <img
                          src={insurer.logo}
                          alt={`${insurer.name} logo`}
                          className="insurance-logo"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{language === "es" ? "Encuéntrenos" : "Find Us"}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 overflow-hidden rounded-b-lg">
                <iframe
                  src="https://maps.google.com/maps?q=204+Margate+Court,+Margate,+FL+33063&z=15&output=embed"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Car Doctors Collision Center Location"
                  data-testid="map-location"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
