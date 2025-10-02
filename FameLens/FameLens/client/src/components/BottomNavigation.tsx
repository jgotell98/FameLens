import { Button } from "@/components/ui/button";
import { Home, Trophy, Plus, Zap, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { link } from "fs";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  hasNewNotifications?: boolean;
}

const navItems = [
  { id: "feed", icon: Home, label: "Feed", link:"/" },
  { id: "rankings", icon: Trophy, label: "Rankings", link:"/rankings" },
  { id: "upload", icon: Plus, label: "Upload", link:"/upload" },
  { id: "stories", icon: Zap, label: "Stories", link:"/stories" },
  { id: "profile", icon: User, label: "Profile", link:"/profile" }
];

export default function BottomNavigation({ 
  activeTab, 
  onTabChange, 
  hasNewNotifications = false 
}: BottomNavigationProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-40">
      <div className="flex items-center justify-around p-2 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const isUpload = item.id === "upload";
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              size={isUpload ? "default" : "icon"}
              className={`relative flex flex-col items-center gap-1 h-auto py-2 px-3 ${
                isUpload ? 'bg-primary text-primary-foreground rounded-full' : ''
              }`}
              onClick={() => {
                console.log(`Navigating to ${item.label}`);
                onTabChange(item.id);
              }}
              data-testid={`button-nav-${item.id}`}
            >
              <Icon className={`${isUpload ? 'w-5 h-5' : 'w-5 h-5'}`} />
              {!isUpload && (
                <span className="text-xs font-medium">{item.label}</span>
              )}
              
              {/* Notification badge for stories/notifications */}
              {item.id === "stories" && hasNewNotifications && (
                <Badge className="absolute -top-1 -right-1 w-2 h-2 p-0 bg-red-500 text-white rounded-full" />
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
}