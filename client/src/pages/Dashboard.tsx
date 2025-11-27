import { useLocation } from "wouter";
import Navbar from "@/components/layout/Navbar";
import AgentDashboard from "@/components/dashboard/AgentDashboard";

interface DashboardProps {
  isLoggedIn?: boolean;
  onLogout?: () => void;
}

export default function Dashboard({ isLoggedIn = true, onLogout }: DashboardProps) {
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    onLogout?.();
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar
        onLoginClick={() => setLocation("/login")}
        onSignupClick={() => setLocation("/signup")}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
      />
      
      <AgentDashboard />
    </div>
  );
}
