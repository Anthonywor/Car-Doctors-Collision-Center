import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Mail, CheckCircle, Phone } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const subscribeMutation = useMutation({
    mutationFn: async (data: { email: string; phone?: string }) => {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to subscribe");
      }
      return result;
    },
    onSuccess: (data) => {
      setIsSubscribed(true);
      setEmail("");
      setPhone("");
      toast({
        title: "Subscribed!",
        description: data.message,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      subscribeMutation.mutate({ 
        email: email.trim(), 
        phone: phone.trim() || undefined 
      });
    }
  };

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Mail className="h-10 w-10 opacity-90" />
          <Phone className="h-10 w-10 opacity-90" />
        </div>
        <h2 className="font-heading text-3xl font-bold mb-3">
          Get Exclusive Offers via Email & Text
        </h2>
        <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
          Subscribe to receive exclusive discounts, seasonal car care tips, and be the first to know about our special promotions.
        </p>

        {isSubscribed ? (
          <div className="flex items-center justify-center gap-2 text-lg">
            <CheckCircle className="h-6 w-6" />
            <span>You're subscribed! Check your inbox for updates.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
              data-testid="input-newsletter-email"
            />
            <Input
              type="tel"
              placeholder="Phone number (optional)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
              data-testid="input-newsletter-phone"
            />
            <Button
              type="submit"
              variant="secondary"
              disabled={subscribeMutation.isPending}
              className="whitespace-nowrap"
              data-testid="button-newsletter-subscribe"
            >
              {subscribeMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Subscribe"
              )}
            </Button>
          </form>
        )}

        <p className="text-xs opacity-70 mt-4 max-w-md mx-auto">
          By signing up, you agree to receive marketing emails and SMS messages. Msg & data rates may apply. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
