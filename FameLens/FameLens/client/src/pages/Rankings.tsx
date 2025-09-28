import RankingLeaderboard from "@/components/RankingLeaderboard";
import UserCard from "@/components/UserCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Users, Zap } from "lucide-react";

export default function Rankings() {
  //todo: remove mock functionality
  const currentUser = {
    id: "current",
    username: "you",
    displayName: "Your Profile",
    followers: 45200,
    following: 890,
    posts: 156,
    status: "smallCreator" as const,
    tags: ["photography", "travel", "lifestyle"],
    rankPosition: 342,
    rankChange: 15,
    nextTierProgress: 68 // percentage to next tier
  };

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
    }
  ];

  return (
    <div className="max-w-md mx-auto pb-20">
      <div className="space-y-6 p-4">
        {/* Your ranking card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Your Ranking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold" data-testid="text-current-rank">#{currentUser.rankPosition}</p>
                  <p className="text-sm text-muted-foreground">Global Ranking</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-green-500">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-semibold">+{currentUser.rankChange}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">This week</p>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Progress to Creator</span>
                  <span>{currentUser.nextTierProgress}%</span>
                </div>
                <Progress value={currentUser.nextTierProgress} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Need 204,800 more followers to reach Creator status
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card>
            <CardContent className="p-3 text-center">
              <Users className="w-5 h-5 mx-auto mb-1 text-primary" />
              <p className="text-lg font-semibold" data-testid="text-followers-count">45.2K</p>
              <p className="text-xs text-muted-foreground">Followers</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-3 text-center">
              <Zap className="w-5 h-5 mx-auto mb-1 text-status-creator" />
              <p className="text-lg font-semibold" data-testid="text-engagement-rate">12.8%</p>
              <p className="text-xs text-muted-foreground">Engagement</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-3 text-center">
              <TrendingUp className="w-5 h-5 mx-auto mb-1 text-green-500" />
              <p className="text-lg font-semibold" data-testid="text-growth-rate">+15.2%</p>
              <p className="text-xs text-muted-foreground">Growth</p>
            </CardContent>
          </Card>
        </div>

        {/* Leaderboard */}
        <RankingLeaderboard 
          allTimeUsers={mockAllTimeUsers}
          risingStarUsers={mockRisingStarUsers}
          weeklyUsers={mockAllTimeUsers}
        />
      </div>
    </div>
  );
}