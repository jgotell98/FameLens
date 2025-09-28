import RankingLeaderboard from '../RankingLeaderboard';

export default function RankingLeaderboardExample() {
  //todo: remove mock functionality
  const mockAllTimeUsers = [
    {
      id: "1",
      username: "influencer_queen",
      displayName: "Emma Rodriguez",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      status: "celebrity" as const,
      followers: 12500000,
      engagement: 950000,
      rankPosition: 1,
      change: 0
    },
    {
      id: "2", 
      username: "tech_wizard",
      displayName: "Marcus Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      status: "cult" as const,
      followers: 3200000,
      engagement: 425000,
      rankPosition: 2,
      change: 1
    },
    {
      id: "3",
      username: "artsy_soul",
      displayName: "Luna Martinez",
      status: "creator" as const,
      followers: 850000,
      engagement: 125000,
      rankPosition: 3,
      change: -1
    }
  ];

  const mockRisingStarUsers = [
    {
      id: "4",
      username: "newbie_star",
      displayName: "Alex Kim",
      status: "smallCreator" as const,
      followers: 75000,
      engagement: 35000,
      rankPosition: 1,
      change: 45
    },
    {
      id: "5",
      username: "fresh_content",
      displayName: "Sofia Patel",
      status: "smallCreator" as const,
      followers: 62000,
      engagement: 28000,
      rankPosition: 2,
      change: 32
    },
    {
      id: "6",
      username: "growing_fast",
      displayName: "Jordan Smith",
      status: "regular" as const,
      followers: 45000,
      engagement: 22000,
      rankPosition: 3,
      change: 28
    }
  ];

  return (
    <div className="max-w-md p-4">
      <RankingLeaderboard 
        allTimeUsers={mockAllTimeUsers}
        risingStarUsers={mockRisingStarUsers}
        weeklyUsers={mockAllTimeUsers}
      />
    </div>
  );
}