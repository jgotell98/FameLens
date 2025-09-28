import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import StoryViewer from "@/components/StoryViewer";
import { Plus, Play } from "lucide-react";

interface StoryPreview {
  id: string;
  user: {
    username: string;
    displayName: string;
    avatar?: string;
    status: "celebrity" | "cult" | "creator" | "smallCreator" | "regular";
  };
  thumbnail: string;
  hasNewStory: boolean;
  storiesCount: number;
}

export default function Stories() {
  const [selectedStoryUser, setSelectedStoryUser] = useState<string | null>(null);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

  //todo: remove mock functionality
  const mockStoryPreviews: StoryPreview[] = [
    {
      id: "add-story",
      user: {
        username: "your_story",
        displayName: "Your Story",
        status: "smallCreator"
      },
      thumbnail: "",
      hasNewStory: false,
      storiesCount: 0
    },
    {
      id: "1",
      user: {
        username: "adventure_seeker",
        displayName: "Jake Morrison",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        status: "creator"
      },
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=400&fit=crop",
      hasNewStory: true,
      storiesCount: 3
    },
    {
      id: "2",
      user: {
        username: "citylife_daily",
        displayName: "Maria Santos",
        status: "smallCreator"
      },
      thumbnail: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=300&h=400&fit=crop",
      hasNewStory: true,
      storiesCount: 2
    },
    {
      id: "3",
      user: {
        username: "foodie_adventures",
        displayName: "Emma Chen",
        status: "regular"
      },
      thumbnail: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=400&fit=crop",
      hasNewStory: false,
      storiesCount: 1
    }
  ];

  const mockStories = [
    {
      id: "1",
      user: mockStoryPreviews[1].user,
      content: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
      views: 12500,
      likes: 1850,
      timeAgo: "5m",
      isLiked: false
    },
    {
      id: "2",
      user: mockStoryPreviews[1].user,
      content: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=600&fit=crop",
      views: 10200,
      likes: 1420,
      timeAgo: "1h",
      isLiked: true
    }
  ];

  const handleStoryClick = (storyPreview: StoryPreview) => {
    if (storyPreview.id === "add-story") {
      console.log("Opening story creation");
      return;
    }
    
    console.log(`Opening stories for ${storyPreview.user.username}`);
    setSelectedStoryUser(storyPreview.id);
    setCurrentStoryIndex(0);
  };

  const closeStoryViewer = () => {
    setSelectedStoryUser(null);
  };

  return (
    <div className="max-w-md mx-auto pb-20">
      {/* Stories grid */}
      <div className="p-4">
        <h1 className="text-xl font-semibold mb-4">Stories</h1>
        
        <div className="grid grid-cols-2 gap-3">
          {mockStoryPreviews.map((storyPreview) => (
            <Card 
              key={storyPreview.id}
              className="overflow-hidden hover-elevate cursor-pointer"
              onClick={() => handleStoryClick(storyPreview)}
              data-testid={`card-story-${storyPreview.id}`}
            >
              <CardContent className="p-0">
                <div className="relative aspect-[3/4] bg-muted">
                  {storyPreview.id === "add-story" ? (
                    <div className="flex items-center justify-center h-full bg-gradient-to-br from-primary/20 to-primary/10">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-2">
                          <Plus className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-medium">Add Story</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <img 
                        src={storyPreview.thumbnail} 
                        alt={`${storyPreview.user.displayName}'s story`}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Story indicator */}
                      <div className="absolute top-2 right-2">
                        <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                          <Play className="w-3 h-3 text-white" />
                          <span className="text-xs text-white">{storyPreview.storiesCount}</span>
                        </div>
                      </div>
                      
                      {/* New story indicator */}
                      {storyPreview.hasNewStory && (
                        <div className="absolute top-2 left-2 w-3 h-3 bg-primary rounded-full border-2 border-white"></div>
                      )}
                    </>
                  )}
                </div>
                
                {/* User info */}
                <div className="p-3">
                  <div className="flex items-center gap-2">
                    {storyPreview.id !== "add-story" && (
                      <>
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={storyPreview.user.avatar} alt={storyPreview.user.username} />
                          <AvatarFallback>{storyPreview.user.displayName.charAt(0).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{storyPreview.user.displayName}</p>
                          <p className="text-xs text-muted-foreground truncate">@{storyPreview.user.username}</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Story viewer */}
      {selectedStoryUser && (
        <StoryViewer
          stories={mockStories}
          currentIndex={currentStoryIndex}
          onClose={closeStoryViewer}
          onNext={() => setCurrentStoryIndex(prev => Math.min(prev + 1, mockStories.length - 1))}
          onPrevious={() => setCurrentStoryIndex(prev => Math.max(prev - 1, 0))}
        />
      )}
    </div>
  );
}