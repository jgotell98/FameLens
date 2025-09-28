import { useState } from "react";
import PostCard from "@/components/PostCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";

export default function Feed() {
  const [searchQuery, setSearchQuery] = useState("");

  //todo: remove mock functionality
  const mockPosts = [
    {
      id: "1",
      user: {
        username: "naturelov3r",
        displayName: "Sarah Wilson",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face",
        status: "creator" as const
      },
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
      caption: "Golden hour magic in the mountains! Sometimes you just need to disconnect and find peace in nature's embrace.",
      tags: ["nature", "mountains", "goldenhour", "photography"],
      likes: 15420,
      comments: 342,
      timeAgo: "2h",
      isLiked: false,
      isBookmarked: false,
      rankingBoost: 15
    },
    {
      id: "2",
      user: {
        username: "streetart_king",
        displayName: "Marcus Rodriguez",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        status: "cult" as const
      },
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop",
      caption: "Found this incredible mural in downtown. The colors are absolutely stunning! Street art is the voice of the city.",
      tags: ["streetart", "urban", "colors", "city"],
      likes: 8650,
      comments: 189,
      timeAgo: "4h",
      isLiked: true,
      isBookmarked: true,
      rankingBoost: 8
    },
    {
      id: "3",
      user: {
        username: "foodie_adventures",
        displayName: "Emma Chen",
        status: "smallCreator" as const
      },
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop",
      caption: "Homemade pizza night! Nothing beats the satisfaction of making everything from scratch. Recipe in my bio!",
      tags: ["food", "homemade", "pizza", "cooking"],
      likes: 3240,
      comments: 95,
      timeAgo: "6h",
      isLiked: false,
      isBookmarked: false,
      rankingBoost: 3
    }
  ];

  const filteredPosts = mockPosts.filter(post =>
    post.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
    post.user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-md mx-auto pb-20">
      {/* Search and filter bar */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border p-4 z-10">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search posts, users, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-feed"
            />
          </div>
          <Button variant="outline" size="icon" data-testid="button-filter-feed">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Posts feed */}
      <div className="space-y-6 p-4">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <PostCard key={post.id} {...post} />
          ))
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p>No posts found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}