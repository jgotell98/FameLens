import UserCard from '../UserCard';

export default function UserCardExample() {
  //todo: remove mock functionality
  const mockUsers = [
    {
      id: "1",
      username: "alexphoto",
      displayName: "Alex Rivers",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      followers: 2500000,
      following: 850,
      posts: 432,
      status: "creator" as const,
      tags: ["Photography", "Travel", "Nature", "Urban"],
      rankPosition: 23,
      rankChange: 5,
      isFollowing: false
    },
    {
      id: "2", 
      username: "fashionista_maya",
      displayName: "Maya Chen",
      followers: 1200000,
      following: 1200,
      posts: 892,
      status: "cult" as const,
      tags: ["Fashion", "Style", "Lifestyle"],
      rankPosition: 47,
      rankChange: -3,
      isFollowing: true
    }
  ];

  return (
    <div className="flex flex-col gap-4 p-4 max-w-sm">
      {mockUsers.map(user => (
        <UserCard key={user.id} {...user} />
      ))}
    </div>
  );
}