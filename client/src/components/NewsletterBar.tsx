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
    <div className="bg-accent/10 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {isSubscribed ? (
            <div className="flex items-center gap-2 text-sm text-primary">
              <CheckCircle className="h-4 w-4" />
              <span>You're subscribed!</span>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span className="hidden sm:inline">Join our newsletter for exclusive offers & updates:</span>
                <span className="sm:hidden">Newsletter:</span>
              </div>
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-8 w-48 text-sm"
                  data-testid="input-newsletter-bar-email"
                />
                <Button
                  type="submit"
                  size="sm"
                  disabled={subscribeMutation.isPending}
                  data-testid="button-newsletter-bar-subscribe"
                >
                  {subscribeMutation.isPending ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    "Subscribe"
                  )}
                </Button>
              </form>
              <button
                onClick={() => setIsDismissed(true)}
                className="text-muted-foreground hover:text-foreground p-1"
                aria-label="Dismiss"
                data-testid="button-dismiss-newsletter-bar"
              >
                <X className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
