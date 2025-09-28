import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StatusBadge, { type UserStatus } from "./StatusBadge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, TrendingUp, Calendar } from "lucide-react";

interface RankingUser {
  id: string;
  username: string;
  displayName: string;
  avatar?: string;
  status: UserStatus;
  followers: number;
  engagement: number;
  rankPosition: number;
  change: number; // positive for up, negative for down
}

interface RankingLeaderboardProps {
  allTimeUsers: RankingUser[];
  risingStarUsers: RankingUser[];
  weeklyUsers: RankingUser[];
}

const RankingItem = ({ user, index }: { user: RankingUser; index: number }) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getRankIcon = (position: number) => {
    if (position === 1) return "🥇";
    if (position === 2) return "🥈";
    if (position === 3) return "🥉";
    return `#${position}`;
  };

  return (
    <div className="flex items-center gap-3 p-3 hover-elevate rounded-md border" data-testid={`row-user-${user.id}`}>
      <div className="w-8 text-center">
        <span className="font-bold text-sm">{getRankIcon(user.rankPosition)}</span>
      </div>
      
      <Avatar className="w-10 h-10">
        <AvatarImage src={user.avatar} alt={user.username} />
        <AvatarFallback>{user.displayName.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <p className="font-semibold text-sm truncate">{user.displayName}</p>
          <StatusBadge status={user.status} />
        </div>
        <p className="text-xs text-muted-foreground">@{user.username}</p>
        <div className="flex gap-3 text-xs text-muted-foreground mt-1">
          <span>{formatNumber(user.followers)} followers</span>
          <span>{formatNumber(user.engagement)} engagement</span>
        </div>
      </div>
      
      <div className="text-right">
        {user.change !== 0 && (
          <div className={`flex items-center justify-end gap-1 text-xs ${user.change > 0 ? 'text-green-500' : 'text-red-500'}`}>
            <TrendingUp className={`w-3 h-3 ${user.change < 0 ? 'rotate-180' : ''}`} />
            <span>{Math.abs(user.change)}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default function RankingLeaderboard({ allTimeUsers, risingStarUsers, weeklyUsers }: RankingLeaderboardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-status-celebrity" />
          Rankings
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all-time" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all-time" className="flex items-center gap-2" data-testid="tab-all-time">
              <Trophy className="w-4 h-4" />
              All Time
            </TabsTrigger>
            <TabsTrigger value="rising-star" className="flex items-center gap-2" data-testid="tab-rising-star">
              <TrendingUp className="w-4 h-4" />
              Rising Star
            </TabsTrigger>
            <TabsTrigger value="weekly" className="flex items-center gap-2" data-testid="tab-weekly">
              <Calendar className="w-4 h-4" />
              Weekly
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="all-time" className="space-y-3 mt-4">
            {allTimeUsers.map((user, index) => (
              <RankingItem key={user.id} user={user} index={index} />
            ))}
          </TabsContent>
          
          <TabsContent value="rising-star" className="space-y-3 mt-4">
            {risingStarUsers.map((user, index) => (
              <RankingItem key={user.id} user={user} index={index} />
            ))}
          </TabsContent>
          
          <TabsContent value="weekly" className="space-y-3 mt-4">
            {weeklyUsers.map((user, index) => (
              <RankingItem key={user.id} user={user} index={index} />
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}