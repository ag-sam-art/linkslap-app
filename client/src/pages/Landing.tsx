import { useState } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import AgentPrompt from "@/components/landing/AgentPrompt";
import Pricing from "@/components/landing/Pricing";
import Footer from "@/components/layout/Footer";

interface LandingProps {
  isLoggedIn?: boolean;
  onLogout?: () => void;
}

export default function Landing({ isLoggedIn = false, onLogout }: LandingProps) {
  const [, setLocation] = useLocation();
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGetStarted = () => {
    if (isLoggedIn) {
      const element = document.getElementById("create");
      element?.scrollIntoView({ behavior: "smooth" });
    } else {
      setLocation("/signup");
    }
  };

  const handleLearnMore = () => {
    const element = document.getElementById("features");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const handleGenerateAgent = async (prompt: string) => {
    if (!isLoggedIn) {
      setLocation("/signup");
      return;
    }
    
    setIsGenerating(true);
    // todo: remove mock functionality - this will be replaced with actual API call
    console.log("Generating agent with prompt:", prompt);
    
    setTimeout(() => {
      setIsGenerating(false);
      setLocation("/dashboard");
    }, 2000);
  };

  const handlePreOrder = (tier: string, code?: string) => {
    console.log(`Pre-order selected: ${tier}`, code ? `with code: ${code}` : "");
    setLocation("/signup");
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar
        onLoginClick={() => setLocation("/login")}
        onSignupClick={() => setLocation("/signup")}
        isLoggedIn={isLoggedIn}
        onLogout={onLogout}
      />
      
      <main>
        <Hero
          onGetStarted={handleGetStarted}
          onLearnMore={handleLearnMore}
        />
        
        <div id="features">
          <Features />
        </div>
        
        <AgentPrompt
          onSubmit={handleGenerateAgent}
          isLoading={isGenerating}
        />
        
        <Pricing
          onPreOrder={handlePreOrder}
          slapCodesRemaining={47}
          spotsRemaining={50}
        />
      </main>
      
      <Footer />
    </div>
  );
}
