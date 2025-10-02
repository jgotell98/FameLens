import { useState } from "react";
import PostCard from "@/components/PostCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import { usePosts } from "@/hooks/usePosts";

export default function Feed() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: posts, isLoading } = usePosts();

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
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-900"></div>
          </div>
        ) : !posts?.length ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No posts found.</p>
          </div>
        ) : (
          posts.filter(post =>
            post.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
            post.user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
            !searchQuery
          ).map((post) => (
            <PostCard key={post.id} {...post} />
          ))
        )}
      </div>
    </div>
  );
}