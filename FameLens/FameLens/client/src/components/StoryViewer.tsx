import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatusBadge, { type UserStatus } from "./StatusBadge";
import { X, Heart, Eye, ChevronLeft, ChevronRight } from "lucide-react";

interface Story {
  id: string;
  user: {
    username: string;
    displayName: string;
    avatar?: string;
    status: UserStatus;
  };
  content: string;
  views: number;
  likes: number;
  timeAgo: string;
  isLiked?: boolean;
}

interface StoryViewerProps {
  stories: Story[];
  currentIndex: number;
  onClose: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
}

export default function StoryViewer({ 
  stories, 
  currentIndex, 
  onClose, 
  onNext, 
  onPrevious 
}: StoryViewerProps) {
  const [liked, setLiked] = useState(stories[currentIndex]?.isLiked || false);
  const story = stories[currentIndex];

  if (!story) return null;

  const handleLike = () => {
    setLiked(!liked);
    console.log(`${liked ? 'Unliked' : 'Liked'} story by ${story.user.username}`);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      {/* Story content */}
      <div className="relative w-full max-w-sm h-full bg-black">
        {/* Progress bars */}
        <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
          {stories.map((_, index) => (
            <div 
              key={index} 
              className={`flex-1 h-1 rounded-full ${
                index === currentIndex ? 'bg-white' : 
                index < currentIndex ? 'bg-white/70' : 'bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-8 left-4 right-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarImage src={story.user.avatar} alt={story.user.username} />
              <AvatarFallback>{story.user.displayName.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-white text-sm">{story.user.displayName}</p>
                <StatusBadge status={story.user.status} />
              </div>
              <p className="text-xs text-white/70">{story.timeAgo}</p>
            </div>
          </div>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-white hover:bg-white/20"
            onClick={onClose}
            data-testid="button-close-story"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Story image */}
        <img 
          src={story.content} 
          alt="Story content"
          className="w-full h-full object-cover"
          data-testid="img-story-content"
        />

        {/* Navigation */}
        {onPrevious && currentIndex > 0 && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 text-white hover:bg-white/20"
            onClick={onPrevious}
            data-testid="button-previous-story"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
        )}

        {onNext && currentIndex < stories.length - 1 && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 text-white hover:bg-white/20"
            onClick={onNext}
            data-testid="button-next-story"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        )}

        {/* Bottom actions */}
        <div className="absolute bottom-6 left-4 right-4 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-white/80 text-sm">
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span data-testid="text-story-views">{formatNumber(story.views)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Heart className="w-4 h-4" />
                <span data-testid="text-story-likes">{formatNumber(story.likes)}</span>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 text-white hover:bg-white/20"
              onClick={handleLike}
              data-testid="button-like-story"
            >
              <Heart className={`h-5 w-5 ${liked ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}