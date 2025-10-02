import { useState } from "react";
import { useParams } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StatusBadge from "@/components/StatusBadge";
import PostCard from "@/components/PostCard";
import { Settings, Grid3X3, Bookmark, Tag } from "lucide-react";
import { useProfile, useUserPosts } from "@/hooks/useProfile";

export default function Profile() {
  const [selectedTab, setSelectedTab] = useState("posts");
  const { username } = useParams();
  const { data: profile, isLoading: profileLoading } = useProfile(username || '');
  const { data: userPosts, isLoading: postsLoading } = useUserPosts(username || '');

  if (profileLoading || postsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-2xl font-bold mb-4">User not found</h1>
        <p className="text-gray-600">The user you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Profile Header */}
      <div className="flex items-center gap-6 mb-8">
        <Avatar className="w-32 h-32">
          <AvatarImage src={profile.avatar} />
          <AvatarFallback>{profile.username[0].toUpperCase()}</AvatarFallback>
        </Avatar>
        
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-4">
            <h1 className="text-2xl font-semibold">{profile.displayName || profile.username}</h1>
            <StatusBadge status={profile.status} />
            <Button variant="outline" size="sm" className="ml-auto">
              <Settings className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>
          
          <div className="flex gap-6 mb-4">
            <div>
              <span className="font-semibold">{userPosts?.length || 0}</span> posts
            </div>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="posts" className="flex items-center gap-2">
            <Grid3X3 className="w-4 h-4" />
            Posts
          </TabsTrigger>
          <TabsTrigger value="saved" className="flex items-center gap-2">
            <Bookmark className="w-4 h-4" />
            Saved
          </TabsTrigger>
          <TabsTrigger value="tags" className="flex items-center gap-2">
            <Tag className="w-4 h-4" />
            Tags
          </TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            {userPosts?.map((post: any) => (
              <PostCard
                key={post.id}
                id={post.id}
                user={{
                  username: profile.username,
                  displayName: profile.displayName || profile.username,
                  avatar: profile.avatar,
                  status: profile.status
                }}
                image={post.image}
                caption={post.caption || ''}
                tags={post.tags || []}
                likes={0}
                comments={0}
                timeAgo={new Date(post.createdAt || Date.now()).toLocaleDateString()}
                isLiked={false}
                isBookmarked={false}
                rankingBoost={post.rankingBoost || 0}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="saved">
          <div className="text-center py-8 text-gray-500">
            No saved posts yet
          </div>
        </TabsContent>

        <TabsContent value="tags">
          <div className="flex flex-wrap gap-2">
            {userPosts?.map((post: any) => 
              post.tags?.map((tag: string) => (
                <Badge key={`${post.id}-${tag}`} variant="secondary">
                  {tag}
                </Badge>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}