import { useLanguage } from "@/lib/language-context";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "es" : "en");
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="gap-1.5 text-sm font-medium"
      data-testid="button-language-toggle"
    >
      <Globe className="h-4 w-4" />
      {language === "en" ? "Español" : "English"}
    </Button>
  );
}
