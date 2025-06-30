import React from "react";
import Head from "next/head";
import Link from "next/link";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import GoddessCard, { Goddess } from "@/components/GoddessCard";
import { Button } from "@/components/ui/button";
import { Shield, Twitter, TrendingUp, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const mockGoddesses: Goddess[] = [
  {
    id: "1",
    name: "Goddess Aurora",
    username: "goddess_aurora",
    avatar_url: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
    verified: true,
    rating: 4.9,
    specialties: ["Financial Domination", "Humiliation", "Worship"],
    description: "Experienced financial dominatrix with over 5 years in the lifestyle. Specializing in financial control and psychological domination.",
    twitter_url: "https://twitter.com/goddess_aurora",
    website_url: "https://goddessaurora.com",
    verified_at: "2024-01-15T10:30:00Z"
  },
  {
    id: "2",
    name: "Mistress Raven",
    username: "mistress_raven",
    avatar_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
    verified: true,
    rating: 4.8,
    specialties: ["Blackmail", "Findom", "Sissy Training"],
    description: "Strict and demanding mistress who knows how to extract maximum tribute from devoted subs.",
    twitter_url: "https://twitter.com/mistress_raven",
    verified_at: "2024-02-20T14:15:00Z"
  },
  {
    id: "3",
    name: "Princess Luna",
    username: "princess_luna",
    avatar_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
    verified: true,
    rating: 4.7,
    specialties: ["Worship", "Paypig Training", "Luxury Lifestyle"],
    description: "Young princess who deserves to be spoiled. Expert in turning men into devoted paypigs.",
    twitter_url: "https://twitter.com/princess_luna",
    website_url: "https://princessluna.net",
    verified_at: "2024-03-10T09:45:00Z"
  }
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <Head>
        <title>{t("meta.title")}</title>
        <meta name="description" content={t("meta.description")} />
        <meta name="keywords" content={t("meta.keywords")} />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          <HeroSection />
          
          <section className="py-16 bg-muted/30">
            <div className="container">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold mb-2">{t("home.featuredTitle")}</h2>
                  <p className="text-muted-foreground">
                    {t("home.featuredSubtitle")}
                  </p>
                </div>
                
                <Button variant="outline" className="gap-2">
                  <TrendingUp className="h-4 w-4" />
                  {t("home.viewAll")}
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockGoddesses.map((goddess) => (
                  <GoddessCard key={goddess.id} goddess={goddess} />
                ))}
              </div>
            </div>
          </section>
          
          <section className="py-16">
            <div className="container">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-6">{t("home.whyChooseTitle")}</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <div className="p-6 rounded-lg bg-card border">
                    <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-3">{t("home.rigorousVerificationTitle")}</h3>
                    <p className="text-muted-foreground">
                      {t("home.rigorousVerificationDesc")}
                    </p>
                  </div>
                  
                  <div className="p-6 rounded-lg bg-card border">
                    <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-3">{t("home.communityDrivenTitle")}</h3>
                    <p className="text-muted-foreground">
                      {t("home.communityDrivenDesc")}
                    </p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-lg p-8 border">
                  <h3 className="text-2xl font-bold mb-4">{t("home.readyToVerifyTitle")}</h3>
                  <p className="text-muted-foreground mb-6">
                    {t("home.readyToVerifyDesc")}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button size="lg" className="gap-2" asChild>
                      <Link href="/verification">
                        <Shield className="h-5 w-5" />
                        {t("header.applyVerification")}
                      </Link>
                    </Button>
                    
                    <Button variant="outline" size="lg" className="gap-2" asChild>
                      <a href="https://x.com/findomcheck" target="_blank" rel="noopener noreferrer">
                        <Twitter className="h-5 w-5" />
                        {t("home.contactOnX")}
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        
        <footer className="border-t py-12 bg-muted/30">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                  <span className="text-xl font-bold gradient-text">FindomCheck</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  {t("footer.description")}
                </p>
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="sm" className="gap-2" asChild>
                    <a href="https://x.com/findomcheck" target="_blank" rel="noopener noreferrer">
                      <Twitter className="h-4 w-4" />
                      {t("header.followUs")}
                    </a>
                  </Button>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">{t("footer.platform")}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><Link href="/goddesses" className="hover:text-foreground transition-colors">{t("footer.browseGoddesses")}</Link></li>
                  <li><Link href="/verification" className="hover:text-foreground transition-colors">{t("header.getVerified")}</Link></li>
                  <li><Link href="/about" className="hover:text-foreground transition-colors">{t("header.about")}</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">{t("footer.support")}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><Link href="/help" className="hover:text-foreground transition-colors">{t("footer.helpCenter")}</Link></li>
                  <li><Link href="/guidelines" className="hover:text-foreground transition-colors">{t("footer.communityGuidelines")}</Link></li>
                  <li><Link href="/contact" className="hover:text-foreground transition-colors">{t("footer.contact")}</Link></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
              <p>{t("footer.copyright")}</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export async function getServerSideProps() {
  // This function runs on the server for each request.
  // By adding it, we switch the page from Static Generation to Server-Side Rendering.
  // This helps prevent out-of-memory issues during the build process for complex pages.
  return {
    props: {}, 
  };
}
