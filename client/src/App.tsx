import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Dashboard from "@/pages/Dashboard";
import NotFound from "@/pages/not-found";

function Router() {
  // todo: remove mock functionality - this will be replaced with actual auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (email: string, password: string) => {
    console.log("User logged in:", email);
    setIsLoggedIn(true);
  };

  const handleSignup = (data: { name: string; email: string; password: string }) => {
    console.log("User signed up:", data.email);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    console.log("User logged out");
    setIsLoggedIn(false);
  };

  return (
    <Switch>
      <Route path="/">
        <Landing isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      </Route>
      <Route path="/login">
        <Login onLogin={handleLogin} />
      </Route>
      <Route path="/signup">
        <Signup onSignup={handleSignup} />
      </Route>
      <Route path="/dashboard">
        <Dashboard isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      </Route>
      <Route path="/features">
        <Landing isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      </Route>
      <Route path="/pricing">
        <Landing isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      </Route>
      <Route path="/about">
        <Landing isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
