import { Badge } from "@/components/ui/badge";
import { Crown, Star, Zap, Users, User } from "lucide-react";

export type UserStatus = "celebrity" | "cult" | "creator" | "smallCreator" | "regular";

interface StatusBadgeProps {
  status: UserStatus;
  className?: string;
}

const statusConfig = {
  celebrity: {
    label: "Celebrity",
    icon: Crown,
    className: "bg-status-celebrity text-white border-status-celebrity",
    followers: "10M+"
  },
  cult: {
    label: "Cult",
    icon: Star,
    className: "bg-status-cult text-white border-status-cult",
    followers: "1M+"
  },
  creator: {
    label: "Creator",
    icon: Zap,
    className: "bg-status-creator text-white border-status-creator",
    followers: "250K+"
  },
  smallCreator: {
    label: "Small Creator",
    icon: Users,
    className: "bg-status-smallCreator text-white border-status-smallCreator",
    followers: "50K+"
  },
  regular: {
    label: "Regular",
    icon: User,
    className: "bg-status-regular text-white border-status-regular",
    followers: "0+"
  }
};

export default function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge className={`${config.className} flex items-center gap-1 font-medium ${className}`}>
      <Icon className="w-3 h-3" />
      {config.label}
    </Badge>
  );
}