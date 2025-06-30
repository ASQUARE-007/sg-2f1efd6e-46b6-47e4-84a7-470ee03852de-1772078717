import React from "react";
import Head from "next/head";
import Link from "next/link";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import GoddessCard from "@/components/GoddessCard";
import { Button } from "@/components/ui/button";
import { Shield, Twitter, TrendingUp, Users } from "lucide-react";
import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';

// Define the type for a single goddess
interface Goddess {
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
}

// Mock data - in a real app, this would come from a database
const mockGoddesses: Goddess[] = [
  {
    id: "1",
    name: "Mistress Aria",
    username: "mistress_aria",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=faces",
    verified: true,
    rating: 4.9,
    specialties: ["Financial Domination", "Humiliation", "Worship"],
    description: "Experienced Goddess specializing in financial domination and psychological control. Serving devoted subs for over 5 years.",
    twitterUrl: "https://twitter.com/mistress_aria",
    websiteUrl: "https://mistressaria.com",
    verifiedDate: "2024-01-15"
  },
  {
    id: "2",
    name: "Goddess Luna",
    username: "goddess_luna",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=faces",
    verified: true,
    rating: 4.8,
    specialties: ["Femdom", "Sissy Training", "CBT"],
    description: "Strict and demanding Goddess who knows how to break and rebuild her submissives into perfect servants.",
    twitterUrl: "https://twitter.com/goddess_luna",
    verifiedDate: "2024-02-20"
  },
  {
    id: "3",
    name: "Lady Victoria",
    username: "lady_victoria",
    avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=faces",
    verified: true,
    rating: 4.7,
    specialties: ["Blackmail", "Findom", "Mind Control"],
    description: "Sophisticated Goddess with a taste for the finer things in life. Your wallet will thank you for serving me.",
    twitterUrl: "https://twitter.com/lady_victoria",
    websiteUrl: "https://ladyvictoria.net",
    verifiedDate: "2024-03-10"
  }
];

export const getServerSideProps: GetServerSideProps<{ goddesses: Goddess[] }> = async () => {
  // In a real application, you would fetch this data from your database (e.g., Supabase)
  // For now, we're returning the mock data to demonstrate SSR.
  const goddesses = mockGoddesses;
  return {
    props: {
      goddesses,
    },
  };
};

export default function Home({ goddesses }: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>FindomCheck - Verified BDSM Goddesses Platform</title>
        <meta name="description" content="The premier verification platform for BDSM Goddesses. Discover authentic, verified dominants who have been thoroughly vetted by our community." />
        <meta name="keywords" content="BDSM, Findom, Goddess, Verification, Dominatrix, Femdom" />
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
                  <h2 className="text-3xl font-bold mb-2">Featured Verified Goddesses</h2>
                  <p className="text-muted-foreground">
                    Discover our most highly rated and recently verified Goddesses
                  </p>
                </div>
                
                <Button variant="outline" className="gap-2">
                  <TrendingUp className="h-4 w-4" />
                  View All
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {goddesses.map((goddess) => (
                  <GoddessCard key={goddess.id} goddess={goddess} />
                ))}
              </div>
            </div>
          </section>
          
          <section className="py-16">
            <div className="container">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-6">Why Choose FindomCheck?</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <div className="p-6 rounded-lg bg-card border">
                    <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-3">Rigorous Verification</h3>
                    <p className="text-muted-foreground">
                      Every Goddess undergoes our comprehensive verification process, 
                      including identity confirmation and community validation.
                    </p>
                  </div>
                  
                  <div className="p-6 rounded-lg bg-card border">
                    <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-3">Community Driven</h3>
                    <p className="text-muted-foreground">
                      Our platform is built by and for the BDSM community, 
                      ensuring authentic connections and experiences.
                    </p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-lg p-8 border">
                  <h3 className="text-2xl font-bold mb-4">Ready to Get Verified?</h3>
                  <p className="text-muted-foreground mb-6">
                    Join our exclusive community of verified Goddesses and connect with devoted submissives.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button size="lg" className="gap-2">
                      <Shield className="h-5 w-5" />
                      Apply for Verification
                    </Button>
                    
                    <Button variant="outline" size="lg" className="gap-2">
                      <Twitter className="h-5 w-5" />
                      Contact on X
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
                  The premier verification platform for BDSM Goddesses. 
                  Building trust and authenticity in the community.
                </p>
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="sm" className="gap-2" asChild>
                    <a href="https://x.com/findomcheck" target="_blank" rel="noopener noreferrer">
                      <Twitter className="h-4 w-4" />
                      Follow Us
                    </a>
                  </Button>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Platform</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><Link href="/goddesses" className="hover:text-foreground transition-colors">Browse Goddesses</Link></li>
                  <li><Link href="/verification" className="hover:text-foreground transition-colors">Get Verified</Link></li>
                  <li><Link href="/about" className="hover:text-foreground transition-colors">About Us</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><Link href="/help" className="hover:text-foreground transition-colors">Help Center</Link></li>
                  <li><Link href="/guidelines" className="hover:text-foreground transition-colors">Community Guidelines</Link></li>
                  <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
              <p>&copy; 2024 FindomCheck. All rights reserved. | Building trust in the BDSM community.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
