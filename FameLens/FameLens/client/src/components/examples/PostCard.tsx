import PostCard from '../PostCard';

export default function PostCardExample() {
  //todo: remove mock functionality
  const mockPost = {
    id: "1",
    user: {
      username: "naturelov3r",
      displayName: "Sarah Wilson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face",
      status: "creator" as const
    },
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
    caption: "Golden hour magic in the mountains! Sometimes you just need to disconnect and find peace in nature's embrace. 🏔️✨",
    tags: ["nature", "mountains", "goldenhour", "photography"],
    likes: 15420,
    comments: 342,
    timeAgo: "2h",
    isLiked: false,
    isBookmarked: false,
    rankingBoost: 15
  };

  return (
    <div className="max-w-sm p-4">
      <PostCard {...mockPost} />
    </div>
  );
}