import { useState } from "react";
import { useLocation } from "wouter";
import LoginForm from "@/components/auth/LoginForm";

interface LoginProps {
  onLogin?: (email: string, password: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (email: string, password: string) => {
    setIsLoading(true);
    setError("");
    
    // todo: remove mock functionality - will be replaced with actual auth
    console.log("Login attempt:", email);
    
    setTimeout(() => {
      setIsLoading(false);
      onLogin?.(email, password);
      setLocation("/dashboard");
    }, 1000);
  };

  const handleSignupClick = () => {
    setLocation("/signup");
  };

  const handleForgotPassword = () => {
    console.log("Forgot password flow");
    // todo: implement forgot password
  };

  return (
    <LoginForm
      onSubmit={handleSubmit}
      onSignupClick={handleSignupClick}
      onForgotPassword={handleForgotPassword}
      isLoading={isLoading}
      error={error}
    />
  );
}
