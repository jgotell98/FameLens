import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ThemeToggle from "@/components/ThemeToggle";
import BottomNavigation from "@/components/BottomNavigation";
import Feed from "@/pages/Feed";
import Rankings from "@/pages/Rankings";
import Upload from "@/pages/Upload";
import Stories from "@/pages/Stories";
import Profile from "@/pages/Profile";
import NotFound from "@/pages/not-found";

function Router() {
  const [location] = useLocation();
  const [activeTab, setActiveTab] = useState(() => {
    if (location === "/rankings") return "rankings";
    if (location === "/upload") return "upload";
    if (location === "/stories") return "stories";
    if (location === "/profile") return "profile";
    return "feed";
  });

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    // In a real app, this would use wouter's navigation
    console.log(`Navigating to ${tab}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border z-30 p-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <h1 className="text-xl font-bold text-primary">RankUp</h1>
          <ThemeToggle />
        </div>
      </header>

      {/* Main content */}
      <main className="min-h-screen">
        <Switch>
          <Route path="/rankings">
            <Rankings />
          </Route>
          <Route path="/upload">
            <Upload />
          </Route>
          <Route path="/stories">
            <Stories />
          </Route>
          <Route path="/profile">
            <Profile />
          </Route>
          <Route path="/">
            <Feed />
          </Route>
          <Route component={NotFound} />
        </Switch>
      </main>

      {/* Bottom navigation */}
      <BottomNavigation 
        activeTab={activeTab}
        onTabChange={handleTabChange}
        hasNewNotifications={true}
      />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}