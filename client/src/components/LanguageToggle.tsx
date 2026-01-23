import { useLanguage } from "@/lib/language-context";
import { Globe } from "lucide-react";

export default function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="flex items-center gap-1 text-sm" data-testid="language-toggle">
      <Globe className="h-4 w-4 text-muted-foreground" />
      <button
        onClick={() => setLanguage("en")}
        className={`px-2 py-1 rounded transition-colors ${
          language === "en"
            ? "text-primary font-semibold"
            : "text-muted-foreground hover:text-foreground"
        }`}
        data-testid="button-language-english"
      >
        {t.language.english}
      </button>
      <span className="text-muted-foreground">|</span>
      <button
        onClick={() => setLanguage("es")}
        className={`px-2 py-1 rounded transition-colors ${
          language === "es"
            ? "text-primary font-semibold"
            : "text-muted-foreground hover:text-foreground"
        }`}
        data-testid="button-language-spanish"
      >
        {t.language.spanish}
      </button>
    </div>
  );
}
