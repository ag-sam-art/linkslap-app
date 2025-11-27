import { useState } from "react";
import { useLocation } from "wouter";
import SignupForm from "@/components/auth/SignupForm";

interface SignupProps {
  onSignup?: (data: { name: string; email: string; password: string }) => void;
}

export default function Signup({ onSignup }: SignupProps) {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (data: { name: string; email: string; password: string }) => {
    setIsLoading(true);
    setError("");
    
    // todo: remove mock functionality - will be replaced with actual auth
    console.log("Signup attempt:", data.email);
    
    setTimeout(() => {
      setIsLoading(false);
      onSignup?.(data);
      setLocation("/dashboard");
    }, 1000);
  };

  const handleLoginClick = () => {
    setLocation("/login");
  };

  return (
    <SignupForm
      onSubmit={handleSubmit}
      onLoginClick={handleLoginClick}
      isLoading={isLoading}
      error={error}
    />
  );
}
