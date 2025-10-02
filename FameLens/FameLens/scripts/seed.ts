import { db } from "../server/db";
import { users, posts, tags, postTags } from "../shared/schema";
import bcrypt from "bcrypt";

async function seed() {
  try {
    // Create mock users
    const mockUsers = [
      {
        username: "photographer_jane",
        password: "pass123",
        displayName: "Jane Smith",
        status: "creator",
        avatar: "https://picsum.photos/id/64/150/150"
      },
      {
        username: "travel_mike",
        password: "pass123",
        displayName: "Mike Johnson",
        status: "creator",
        avatar: "https://picsum.photos/id/65/150/150"
      },
      {
        username: "foodie_sarah",
        password: "pass123",
        displayName: "Sarah Chen",
        status: "creator",
        avatar: "https://picsum.photos/id/66/150/150"
      },
      {
        username: "art_alex",
        password: "pass123",
        displayName: "Alex Rivera",
        status: "creator",
        avatar: "https://picsum.photos/id/67/150/150"
      },
      {
        username: "tech_sam",
        password: "pass123",
        displayName: "Sam Taylor",
        status: "creator",
        avatar: "https://picsum.photos/id/68/150/150"
      }
    ];

    console.log('Creating users...');
    
    // Create users with hashed passwords
    const createdUsers = await Promise.all(
      mockUsers.map(async (user) => {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        const [createdUser] = await db.insert(users)
          .values({
            username: user.username,
            password: hashedPassword,
            displayName: user.displayName,
            status: user.status,
            avatar: user.avatar
          })
          .returning();
        console.log(`Created user: ${user.username}`);
        return createdUser;
      })
    );

    console.log('Creating tags...');

    // Create tags
    const tagData = [
      { name: "photography" },
      { name: "nature" },
      { name: "travel" },
      { name: "food" },
      { name: "art" },
      { name: "music" },
      { name: "fashion" },
      { name: "technology" },
      { name: "lifestyle" },
      { name: "fitness" },
      { name: "gaming" },
      { name: "coding" }
    ];

    const createdTags = await db.insert(tags)
      .values(tagData)
      .onConflictDoNothing()
      .returning();

    console.log(`Created ${createdTags.length} tags`);

    console.log('Creating posts...');

    // Create posts for each user
    const postTemplates = [
      {
        tags: ["photography", "nature"],
        imageId: "10",
        caption: "Captured this amazing sunset today! The colors are just incredible 🌅 #nature #photography"
      },
      {
        tags: ["travel", "photography"],
        imageId: "11",
        caption: "Exploring new places and making memories 🌎 #travel #adventure"
      },
      {
        tags: ["food", "lifestyle"],
        imageId: "12",
        caption: "Homemade pasta night! 🍝 #foodie #cooking"
      },
      {
        tags: ["art", "creativity"],
        imageId: "13",
        caption: "Latest piece finished! What do you think? 🎨 #art #creative"
      },
      {
        tags: ["technology", "coding"],
        imageId: "14",
        caption: "Setting up my new dev environment 💻 #coding #tech"
      }
    ];

    // Create posts for each user with their associated tags
    for (const user of createdUsers) {
      console.log(`Creating posts for user ${user.username}...`);
      
      for (const template of postTemplates) {
        const [post] = await db.insert(posts)
          .values({
            userId: user.id,
            image: `https://picsum.photos/id/${template.imageId}/800/600`,
            caption: template.caption
          })
          .returning();

        // Link posts with tags
        const relevantTags = createdTags.filter(tag => 
          template.tags.includes(tag.name)
        );

        for (const tag of relevantTags) {
          await db.insert(postTags)
            .values({
              postId: post.id,
              tagId: tag.id
            })
            .onConflictDoNothing();
        }
      }
    }

    console.log('✅ Seed data inserted successfully');
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed database:', error);
    process.exit(1);
  }
}

seed();