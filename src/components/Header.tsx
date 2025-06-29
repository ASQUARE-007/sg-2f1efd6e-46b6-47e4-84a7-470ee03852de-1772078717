
import { Button } from "@/components/ui/button";
import { Shield, Twitter, Menu, Search } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold gradient-text">FindomCheck</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/goddesses" className="text-sm font-medium hover:text-primary transition-colors">
              {t("header.verifiedGoddesses")}
            </Link>
            <Link href="/verification" className="text-sm font-medium hover:text-primary transition-colors">
              {t("header.getVerified")}
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
              {t("header.about")}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder={t("header.searchPlaceholder")}
              className="bg-muted/50 border-0 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <LanguageSwitcher />
          
          <Link href="https://x.com/findomcheck" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="gap-2">
              <Twitter className="h-4 w-4" />
              {t("header.followUs")}
            </Button>
          </Link>
          
          <Button className="hidden md:inline-flex">
            {t("header.applyVerification")}
          </Button>
          
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
