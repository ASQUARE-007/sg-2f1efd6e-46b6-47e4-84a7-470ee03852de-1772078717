
import { Button } from "@/components/ui/button";
import { Shield, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-indigo-500/10"
        style={{
          backgroundImage: "url('/dots.svg')",
          backgroundSize: "60px 60px",
          backgroundRepeat: "repeat"
        }}
      />
      
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-16 w-16 text-primary" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
            {t("hero.title")}
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t("hero.subtitle")}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="gap-2 text-lg px-8 py-6">
              {t("hero.browseGoddesses")}
              <ArrowRight className="h-5 w-5" />
            </Button>
            
            <Button variant="outline" size="lg" className="gap-2 text-lg px-8 py-6">
              <Shield className="h-5 w-5" />
              {t("hero.learnMore")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
