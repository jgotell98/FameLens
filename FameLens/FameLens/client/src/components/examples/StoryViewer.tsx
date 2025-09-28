import { useState } from 'react';
import StoryViewer from '../StoryViewer';
import { Button } from '@/components/ui/button';

export default function StoryViewerExample() {
  const [showStory, setShowStory] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  //todo: remove mock functionality
  const mockStories = [
    {
      id: "1",
      user: {
        username: "adventure_seeker",
        displayName: "Jake Morrison",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        status: "creator" as const
      },
      content: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
      views: 12500,
      likes: 1850,
      timeAgo: "5m",
      isLiked: false
    },
    {
      id: "2",
      user: {
        username: "citylife_daily",
        displayName: "Maria Santos",
        status: "smallCreator" as const
      },
      content: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=400&h=600&fit=crop",
      views: 8200,
      likes: 920,
      timeAgo: "1h",
      isLiked: true
    }
  ];

  if (showStory) {
    return (
      <StoryViewer
        stories={mockStories}
        currentIndex={currentIndex}
        onClose={() => setShowStory(false)}
        onNext={() => setCurrentIndex(prev => Math.min(prev + 1, mockStories.length - 1))}
        onPrevious={() => setCurrentIndex(prev => Math.max(prev - 1, 0))}
      />
    );
  }

  return (
    <div className="p-4">
      <Button onClick={() => setShowStory(true)}>
        View Stories Example
      </Button>
    </div>
  );
}