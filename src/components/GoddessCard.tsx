
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { CheckCircle2, User, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";

export interface Goddess {
  id: string;
  name: string;
  username: string;
  avatar_url: string;
  verified: boolean;
  rating: number | null;
  specialties: string[];
  description: string;
  twitter_url: string;
  website_url?: string;
  verified_at: string;
}

interface GoddessCardProps {
  goddess: Goddess;
}

export default function GoddessCard({ goddess }: GoddessCardProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-card border rounded-xl overflow-hidden shadow-lg hover:shadow-primary/20 transition-shadow duration-300 flex flex-col h-full">
      <div className="relative">
        <Image 
          src={goddess.avatar_url}
          alt={`Avatar of ${goddess.name}`}
          width={400}
          height={192}
          className="w-full h-48 object-cover"
        />
        
        <div className="absolute top-3 right-3">
          {goddess.verified && (
            <Badge variant="default" className="bg-green-500 hover:bg-green-600 text-white gap-1.5 pl-2 pr-2.5">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t("goddess.verified")}
            </Badge>
          )}
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-foreground">{goddess.name}</h3>
          {goddess.rating && (
            <div className="flex items-center gap-1 text-sm text-amber-400">
              <Star className="h-4 w-4 fill-current" />
              <span>{goddess.rating.toFixed(1)}</span>
            </div>
          )}
        </div>
        
        <a 
          href={goddess.twitter_url}
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm text-muted-foreground hover:text-primary transition-colors mb-3"
        >
          @{goddess.username}
        </a>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {goddess.specialties.slice(0, 3).map((specialty) => (
            <Badge key={specialty} variant="secondary" className="text-xs">
              {specialty}
            </Badge>
          ))}
        </div>
        
        <p className="text-sm text-muted-foreground mb-5 flex-grow">
          {goddess.description}
        </p>
        
        <div className="mt-auto pt-4 border-t border-border/20 flex items-center justify-between gap-3">
          <Button variant="default" size="sm" className="w-full gap-2">
            <User className="h-4 w-4" />
            {t("goddess.viewProfile")}
          </Button>
          {goddess.website_url && (
            <Button variant="outline" size="sm" asChild>
              <a href={goddess.website_url} target="_blank" rel="noopener noreferrer" className="gap-2">
                <Globe className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
