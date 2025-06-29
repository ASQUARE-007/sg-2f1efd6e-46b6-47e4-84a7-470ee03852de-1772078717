
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Twitter, Star, Users, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-indigo-500/10" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.02"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
      
      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Badge className="verified-badge text-sm px-4 py-2">
              <Shield className="h-4 w-4" />
              Official Verification Platform
            </Badge>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">FindomCheck</span>
            <br />
            <span className="text-foreground">Verified Goddesses</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            The premier verification platform for BDSM Goddesses. 
            Discover authentic, verified dominants who have been thoroughly vetted by our community.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" className="text-lg px-8 py-6 gap-2">
              <Users className="h-5 w-5" />
              Browse Verified Goddesses
            </Button>
            
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 gap-2" asChild>
              <Link href="https://x.com/findomcheck" target="_blank" rel="noopener noreferrer">
                <Twitter className="h-5 w-5" />
                Follow on X
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Verified Profiles</h3>
              <p className="text-sm text-muted-foreground">
                Every Goddess is thoroughly verified through our rigorous process
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto mb-4">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Community Rated</h3>
              <p className="text-sm text-muted-foreground">
                Real reviews and ratings from the BDSM community
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mx-auto mb-4">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Trusted Platform</h3>
              <p className="text-sm text-muted-foreground">
                Official verification backed by our X community
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
