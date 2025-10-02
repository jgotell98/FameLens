import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatusBadge, { type UserStatus } from "./StatusBadge";
import { Heart, MessageCircle, Share, MoreHorizontal, Bookmark, TrendingUp } from "lucide-react";
import { useState } from "react";

export interface PostCardProps {
  id: string;
  user: {
    username: string;
    displayName: string;
    avatar?: string;
    status: UserStatus;
  };
  image: string;
  caption: string;
  tags: string[];
  likes: number;
  comments: number;
  timeAgo: string;
  isLiked?: boolean;
  isBookmarked?: boolean;
  rankingBoost?: number; // how much this post boosted the user's ranking
}

export default function PostCard({
  user,
  image,
  caption,
  tags,
  likes,
  comments,
  timeAgo,
  isLiked = false,
  isBookmarked = false,
  rankingBoost = 0
}: PostCardProps) {
  const [liked, setLiked] = useState(isLiked);
  const [bookmarked, setBookmarked] = useState(isBookmarked);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
    console.log(`${liked ? 'Unliked' : 'Liked'} post by ${user.username}`);
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    console.log(`${bookmarked ? 'Unbookmarked' : 'Bookmarked'} post by ${user.username}`);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        {/* Header */}
        <div className="p-4 pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={user.avatar} alt={user.username} />
                <AvatarFallback>{user.displayName.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm">{user.displayName}</p>
                  <StatusBadge status={user.status} />
                </div>
                <p className="text-xs text-muted-foreground">@{user.username} • {timeAgo}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-post-menu">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>

          {/* Ranking boost indicator */}
          {rankingBoost > 0 && (
            <div className="mt-2 flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="w-3 h-3" />
              <span>+{rankingBoost} ranking points from this post</span>
            </div>
          )}
        </div>

        {/* Image */}
        <div className="aspect-square bg-muted">
          <img 
            src={image} 
            alt="Post content" 
            className="w-full h-full object-cover"
            data-testid="img-post-content"
          />
        </div>

        {/* Actions */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8"
                onClick={handleLike}
                data-testid="button-like-post"
              >
                <Heart className={`h-5 w-5 ${liked ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8"
                onClick={() => console.log('Opening comments')}
                data-testid="button-comment-post"
              >
                <MessageCircle className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8"
                onClick={() => console.log('Sharing post')}
                data-testid="button-share-post"
              >
                <Share className="h-5 w-5" />
              </Button>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8"
              onClick={handleBookmark}
              data-testid="button-bookmark-post"
            >
              <Bookmark className={`h-5 w-5 ${bookmarked ? 'fill-current' : ''}`} />
            </Button>
          </div>

          {/* Engagement stats */}
          <div className="space-y-1 mb-2">
            <p className="font-semibold text-sm" data-testid="text-like-count">
              {formatNumber(likeCount)} likes
            </p>
            <p className="text-sm text-muted-foreground" data-testid="text-comment-count">
              {formatNumber(comments)} comments
            </p>
          </div>

          {/* Caption */}
          <div className="mb-2">
            <p className="text-sm">
              <span className="font-semibold">{user.username}</span> {caption}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs px-2 py-0">
                #{tag}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}