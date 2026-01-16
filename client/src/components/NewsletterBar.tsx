import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Mail, CheckCircle, X } from "lucide-react";

export default function NewsletterBar() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const { toast } = useToast();

  const subscribeMutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to subscribe");
      }
      return data;
    },
    onSuccess: (data) => {
      setIsSubscribed(true);
      setEmail("");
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
      subscribeMutation.mutate(email.trim());
    }
  };

  if (isDismissed) return null;

  return (
    <div className="bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-5">
        <div className="flex flex-wrap items-center justify-center gap-4">
          {isSubscribed ? (
            <div className="flex items-center gap-2 text-base text-primary-foreground font-medium">
              <CheckCircle className="h-5 w-5" />
              <span>You're subscribed!</span>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 text-primary-foreground">
                <Mail className="h-5 w-5" />
                <span className="hidden sm:inline font-medium text-base">Join our newsletter for exclusive offers & updates:</span>
                <span className="sm:hidden font-medium">Newsletter:</span>
              </div>
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-10 w-56 text-sm bg-white text-foreground text-center placeholder:text-center sm:text-left sm:placeholder:text-left"
                  data-testid="input-newsletter-bar-email"
                />
                <Button
                  type="submit"
                  variant="secondary"
                  disabled={subscribeMutation.isPending}
                  data-testid="button-newsletter-bar-subscribe"
                >
                  {subscribeMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Subscribe"
                  )}
                </Button>
              </form>
              <button
                onClick={() => setIsDismissed(true)}
                className="text-primary-foreground/80 hover:text-primary-foreground p-1"
                aria-label="Dismiss"
                data-testid="button-dismiss-newsletter-bar"
              >
                <X className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
