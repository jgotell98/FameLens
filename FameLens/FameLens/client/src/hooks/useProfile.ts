import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

export function useProfile(username: string) {
  return useQuery({
    queryKey: ['profile', username],
    queryFn: async () => {
      const response = await api.get(`/api/profile/${username}`);
      return response.data;
    },
    enabled: !!username
  });
}

export function useUserPosts(username: string) {
  return useQuery({
    queryKey: ['userPosts', username],
    queryFn: async () => {
      const response = await api.get(`/api/profile/${username}`);
      return response.data.posts;
    },
    enabled: !!username
  });
}
