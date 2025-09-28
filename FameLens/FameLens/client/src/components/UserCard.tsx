import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatusBadge, { type UserStatus } from "./StatusBadge";
import { UserPlus, MessageCircle, TrendingUp, TrendingDown } from "lucide-react";

interface UserCardProps {
  id: string;
  username: string;
  displayName: string;
  avatar?: string;
  followers: number;
  following: number;
  posts: number;
  status: UserStatus;
  tags: string[];
  rankPosition: number;
  rankChange: number; // positive for up, negative for down
  isFollowing?: boolean;
  onFollow?: () => void;
  onMessage?: () => void;
  onViewProfile?: () => void;
}

export default function UserCard({
  username,
  displayName,
  avatar,
  followers,
  following,
  posts,
  status,
  tags,
  rankPosition,
  rankChange,
  isFollowing = false,
  onFollow,
  onMessage,
  onViewProfile
}: UserCardProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <Card className="hover-elevate">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src={avatar} alt={username} />
            <AvatarFallback>{displayName.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-sm truncate">{displayName}</h3>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <span>#{rankPosition}</span>
                {rankChange !== 0 && (
                  <div className={`flex items-center ${rankChange > 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {rankChange > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    <span>{Math.abs(rankChange)}</span>
                  </div>
                )}
              </div>
            </div>
            
            <p className="text-xs text-muted-foreground mb-2">@{username}</p>
            
            <StatusBadge status={status} className="mb-2" />
            
            <div className="flex gap-4 text-xs text-muted-foreground mb-2">
              <span><strong>{formatNumber(followers)}</strong> followers</span>
              <span><strong>{formatNumber(following)}</strong> following</span>
              <span><strong>{formatNumber(posts)}</strong> posts</span>
            </div>
            
            <div className="flex flex-wrap gap-1 mb-3">
              {tags.slice(0, 3).map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs px-2 py-0">
                  {tag}
                </Badge>
              ))}
              {tags.length > 3 && (
                <Badge variant="secondary" className="text-xs px-2 py-0">
                  +{tags.length - 3}
                </Badge>
              )}
            </div>
            
            <div className="flex gap-2">
              <Button 
                size="sm" 
                variant={isFollowing ? "secondary" : "default"}
                onClick={() => {
                  console.log(`${isFollowing ? 'Unfollowing' : 'Following'} ${username}`);
                  onFollow?.();
                }}
                className="flex-1"
                data-testid={`button-follow-${username}`}
              >
                <UserPlus className="w-3 h-3 mr-1" />
                {isFollowing ? "Following" : "Follow"}
              </Button>
              
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => {
                  console.log(`Messaging ${username}`);
                  onMessage?.();
                }}
                data-testid={`button-message-${username}`}
              >
                <MessageCircle className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}