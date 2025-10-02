import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";
import { type UserStatus } from "../client/src/components/StatusBadge";
import { users, posts, tags, postTags, type Post, type User, type Tag, type PostTag } from "../shared/schema";
import bcrypt from "bcrypt";

export async function registerRoutes(app: Express): Promise<Server> {
  // Profile routes
  app.get('/api/profile/:username', async (req: Request, res: Response) => {
    try {
      const { username } = req.params;
      
      // Get user data
      const user = await db.query.users.findFirst({
        where: eq(users.username, username)
      });

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      // Get user's posts
      const userPosts = await db.query.posts.findMany({
        where: eq(posts.userId, user.id)
      });

      // Get post counts and other stats
      const postCount = userPosts.length;
      
      const response = {
        ...user,
        posts: userPosts,
        postCount,
        password: undefined // Remove sensitive data
      };

      res.json(response);
    } catch (error) {
      console.error('Error fetching profile:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Posts routes
  app.get('/api/posts', async (req: Request, res: Response) => {
    try {
      const allPosts = await db.query.posts.findMany({
        orderBy: desc(posts.createdAt)
      });
      
      // Fetch user data and tags for each post
      const enrichedPosts = await Promise.all(allPosts.map(async (post: Post) => {
        const user = await db.query.users.findFirst({
          where: eq(users.id, post.userId)
        }) as User | null;
        
        const postTagsData: PostTag[] = await db.query.postTags.findMany({
          where: eq(postTags.postId, post.id)
        });
        
        const tagPromises = postTagsData.map((pt: PostTag) => 
          db.query.tags.findFirst({
            where: eq(tags.id, pt.tagId)
          }).then(result => result || null)
        );
        
        const tagData = await Promise.all(tagPromises);
        const tagNames: string[] = tagData.map((t: Tag | null) => t?.name || '').filter(Boolean);
        
        return {
          id: post.id,
          user: {
            username: user?.username || '',
            displayName: user?.displayName || user?.username || '',
            avatar: user?.avatar,
            status: (user?.status || 'user') as UserStatus
          },
          image: post.image,
          caption: post.caption || '',
          tags: tagNames,
          likes: 0, // TODO: Implement likes
          comments: 0, // TODO: Implement comments
          timeAgo: new Date(post.createdAt || Date.now()).toLocaleDateString(),
          rankingBoost: post.rankingBoost || 0
        };
      }));

      res.json(enrichedPosts);
    } catch (error) {
      console.error('Error fetching posts:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.get('/api/posts/:id', async (req: Request, res: Response) => {
    try {
      const post = await db.query.posts.findFirst({
        where: eq(posts.id, req.params.id)
      });
      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }
      res.json(post);
    } catch (error) {
      console.error('Error fetching post:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
