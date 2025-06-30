import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Twitter, ExternalLink, Star } from "lucide-react";
import Image from "next/image";
import { formatDate } from "@/lib/utils";

interface GoddessCardProps {
  goddess: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
    rating: number;
    specialties: string[];
    description: string;
    twitterUrl?: string;
    websiteUrl?: string;
    verifiedDate: string;
  };
}

export default function GoddessCard({ goddess }: GoddessCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-[1.02] bg-card/50 backdrop-blur">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-pink-500 to-purple-600 p-0.5">
              <div className="w-full h-full rounded-full overflow-hidden bg-background">
                <Image
                  src={goddess.avatar}
                  alt={goddess.name}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {goddess.verified && (
              <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-1">
                <Shield className="h-3 w-3 text-primary-foreground" />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-lg truncate">{goddess.name}</h3>
              {goddess.verified && (
                <Badge className="verified-badge">
                  <Shield className="h-3 w-3" />
                  Verified
                </Badge>
              )}
            </div>
            
            <p className="text-sm text-muted-foreground mb-2">@{goddess.username}</p>
            
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(goddess.rating)
                      ? "text-yellow-400 fill-current"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
              <span className="text-sm text-muted-foreground ml-1">
                ({goddess.rating.toFixed(1)})
              </span>
            </div>
            
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {goddess.description}
            </p>
            
            <div className="flex flex-wrap gap-1 mb-4">
              {goddess.specialties.slice(0, 3).map((specialty) => (
                <Badge key={specialty} variant="secondary" className="text-xs">
                  {specialty}
                </Badge>
              ))}
              {goddess.specialties.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{goddess.specialties.length - 3} more
                </Badge>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              {goddess.twitterUrl && (
                <Button variant="outline" size="sm" className="gap-2" asChild>
                  <a href={goddess.twitterUrl} target="_blank" rel="noopener noreferrer">
                    <Twitter className="h-3 w-3" />
                    Twitter
                  </a>
                </Button>
              )}
              
              {goddess.websiteUrl && (
                <Button variant="outline" size="sm" className="gap-2" asChild>
                  <a href={goddess.websiteUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-3 w-3" />
                    Website
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
        
        {goddess.verified && (
          <div className="mt-4 pt-4 border-t border-border/50">
            <p className="text-xs text-muted-foreground">
              ✓ Verified by FindomCheck on {formatDate(goddess.verifiedDate)}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
