import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    service: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    toast({
      title: "Request Sent!",
      description: "We'll contact you within 2 hours to discuss your repair needs.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      vehicle: "",
      service: "",
      message: ""
    });
  };

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4" data-testid="text-contact-title">
            Get Your Free Estimate
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-contact-subtitle">
            Fill out the form below and we'll get back to you within 2 hours
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Request an Estimate</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      required
                      data-testid="input-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      required
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                      required
                      data-testid="input-phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vehicle">Vehicle (Year/Make/Model)</Label>
                    <Input
                      id="vehicle"
                      value={formData.vehicle}
                      onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                      placeholder="2022 Honda Accord"
                      required
                      data-testid="input-vehicle"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service">Service Needed</Label>
                  <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
                    <SelectTrigger id="service" data-testid="select-service">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="collision">Collision Repair</SelectItem>
                      <SelectItem value="painting">Auto Painting</SelectItem>
                      <SelectItem value="dent">Paintless Dent Removal</SelectItem>
                      <SelectItem value="frame">Frame Straightening</SelectItem>
                      <SelectItem value="insurance">Insurance Claim</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Damage Description</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Please describe the damage to your vehicle..."
                    rows={4}
                    required
                    data-testid="input-message"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full sm:w-auto" data-testid="button-submit">
                  Request Free Estimate
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Address</p>
                    <div className="text-sm text-primary space-y-2">
                      <a href="https://maps.google.com/?q=204+Margate+Court+Margate+FL+33063" target="_blank" rel="noopener noreferrer" className="hover:underline block" data-testid="link-google-maps">
                        Google Maps
                      </a>
                      <a href="https://maps.apple.com/?q=204+Margate+Court+Margate+FL+33063" target="_blank" rel="noopener noreferrer" className="hover:underline block" data-testid="link-apple-maps">
                        Apple Maps
                      </a>
                      <a href="https://waze.com/ul?q=204+Margate+Court+Margate+FL+33063" target="_blank" rel="noopener noreferrer" className="hover:underline block" data-testid="link-waze">
                        Waze
                      </a>
                      <p className="text-muted-foreground">
                        204 Margate Court<br />
                        Margate, FL 33063
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Phone</p>
                    <a href="tel:954-907-2869" className="text-sm text-primary hover:underline" data-testid="text-phone">
                      (954) 907-2869
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Email</p>
                    <a href="mailto:cardoctorscc@gmail.com" className="text-sm text-primary hover:underline" data-testid="text-email">
                      cardoctorscc@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Business Hours</p>
                    <div className="text-sm text-muted-foreground" data-testid="text-hours">
                      <p>Mon-Fri: 8:00 AM - 5:00 PM</p>
                      <p>Saturday: 9:00 AM - 1:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">We Accept</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  We work with all major insurance providers
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-3 py-1 bg-muted rounded-full">State Farm</span>
                  <span className="text-xs px-3 py-1 bg-muted rounded-full">Geico</span>
                  <span className="text-xs px-3 py-1 bg-muted rounded-full">Progressive</span>
                  <span className="text-xs px-3 py-1 bg-muted rounded-full">Allstate</span>
                  <span className="text-xs px-3 py-1 bg-muted rounded-full">USAA</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
