
import { Link, useLocation } from "react-router-dom";
import { Home, Compass, User, Upload, LogIn } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { useSidebar } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sidebar as SidebarPrimitive, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarFooter, SidebarContent } from "@/components/ui/sidebar";

export default function Sidebar() {
  const { open } = useSidebar();
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === path;
    return location.pathname.startsWith(path);
  }

  return (
    <SidebarPrimitive>
      <SidebarHeader>
        {/* You can add a logo here */}
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Home" isActive={isActive('/')}>
              <Link to="/">
                <Home />
                <span>Home</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Explore" isActive={isActive('/explore')}>
              <Link to="/explore">
                <Compass />
                <span>Explore</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Upload" isActive={isActive('/upload')}>
              <Link to="/upload">
                <Upload />
                <span>Upload</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          {user && (
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Profile" isActive={isActive(`/profile/${user.username}`)}>
                <Link to={`/profile/${user.username}`}>
                  <User />
                  <span>Profile</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        {user ? (
          <Link to={`/profile/${user.username}`}>
            <div className="flex items-center gap-3 p-2">
              <Avatar className="w-8 h-8">
                <AvatarImage src={user.avatar} />
                <AvatarFallback>{user.username[0].toUpperCase()}</AvatarFallback>
              </Avatar>
              {open && (
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-semibold truncate">{user.displayName || user.username}</span>
                  <span className="text-xs text-gray-500 truncate">@{user.username}</span>
                </div>
              )}
            </div>
          </Link>
        ) : (
          <div className="p-2">
            <Button asChild className="w-full">
              <Link to="/login">
                <LogIn className="mr-2 h-4 w-4" /> Login
              </Link>
            </Button>
          </div>
        )}
      </SidebarFooter>
    </SidebarPrimitive>
  );
}
