import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StatusBadge from "@/components/StatusBadge";
import { Settings, Grid3X3, Bookmark, Tag, MoreHorizontal } from "lucide-react";

export default function Profile() {
  const [selectedTab, setSelectedTab] = useState("posts");

  //todo: remove mock functionality
  const currentUser = {
    username: "your_username",
    displayName: "Your Name",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face",
    bio: "Creating content that inspires and connects. Photography enthusiast, nature lover, and storyteller.",
    followers: 45200,
    following: 890,
    posts: 156,
    status: "smallCreator" as const,
    tags: ["photography", "travel", "lifestyle", "nature"],
    website: "yourwebsite.com"
  };

  const mockPosts = [
    {
      id: "1",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop",
      likes: 1250,
      comments: 45
    },
    {
      id: "2", 
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=300&fit=crop",
      likes: 980,
      comments: 32
    },
    {
      id: "3",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=300&fit=crop",
      likes: 1580,
      comments: 78
    },
    {
      id: "4",
      image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=300&h=300&fit=crop",
      likes: 750,
      comments: 23
    },
    {
      id: "5",
      image: "https://images.unsplash.com/photo-1501436513145-30f24e19fcc4?w=300&h=300&fit=crop",
      likes: 2100,
      comments: 89
    },
    {
      id: "6",
      image: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?w=300&h=300&fit=crop",
      likes: 1350,
      comments: 56
    }
  ];

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="max-w-md mx-auto pb-20">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center p-4 pb-0">
          <h1 className="text-xl font-semibold">{currentUser.username}</h1>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" data-testid="button-profile-menu">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" data-testid="button-profile-settings">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Profile info */}
        <div className="px-4">
          <div className="flex items-start gap-4 mb-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src={currentUser.avatar} alt={currentUser.username} />
              <AvatarFallback>{currentUser.displayName.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="font-semibold text-lg" data-testid="text-posts-count">{currentUser.posts}</p>
                  <p className="text-xs text-muted-foreground">Posts</p>
                </div>
                <div>
                  <p className="font-semibold text-lg" data-testid="text-followers-count">{formatNumber(currentUser.followers)}</p>
                  <p className="text-xs text-muted-foreground">Followers</p>
                </div>
                <div>
                  <p className="font-semibold text-lg" data-testid="text-following-count">{formatNumber(currentUser.following)}</p>
                  <p className="text-xs text-muted-foreground">Following</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <h2 className="font-semibold text-base">{currentUser.displayName}</h2>
              <StatusBadge status={currentUser.status} className="mb-2" />
            </div>
            
            <p className="text-sm text-muted-foreground">
              {currentUser.bio}
            </p>
            
            <p className="text-sm text-primary font-medium">
              {currentUser.website}
            </p>
            
            <div className="flex flex-wrap gap-1">
              {currentUser.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  #{tag}
                </Badge>
              ))}
            </div>

            <div className="flex gap-2">
              <Button className="flex-1" data-testid="button-edit-profile">
                Edit Profile
              </Button>
              <Button variant="outline" className="flex-1" data-testid="button-share-profile">
                Share Profile
              </Button>
            </div>
          </div>
        </div>

        {/* Content tabs */}
        <div>
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="posts" className="flex items-center gap-2" data-testid="tab-posts">
                <Grid3X3 className="w-4 h-4" />
                Posts
              </TabsTrigger>
              <TabsTrigger value="saved" className="flex items-center gap-2" data-testid="tab-saved">
                <Bookmark className="w-4 h-4" />
                Saved
              </TabsTrigger>
              <TabsTrigger value="tagged" className="flex items-center gap-2" data-testid="tab-tagged">
                <Tag className="w-4 h-4" />
                Tagged
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="posts" className="mt-4">
              <div className="grid grid-cols-3 gap-1 px-4">
                {mockPosts.map((post) => (
                  <div 
                    key={post.id} 
                    className="aspect-square bg-muted rounded-sm overflow-hidden hover-elevate cursor-pointer"
                    onClick={() => console.log(`Viewing post ${post.id}`)}
                    data-testid={`img-post-${post.id}`}
                  >
                    <img 
                      src={post.image} 
                      alt="Post"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="saved" className="mt-4">
              <div className="text-center py-8 px-4 text-muted-foreground">
                <Bookmark className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No saved posts yet</p>
                <p className="text-sm">Posts you save will appear here</p>
              </div>
            </TabsContent>
            
            <TabsContent value="tagged" className="mt-4">
              <div className="text-center py-8 px-4 text-muted-foreground">
                <Tag className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No tagged posts yet</p>
                <p className="text-sm">Posts you're tagged in will appear here</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}