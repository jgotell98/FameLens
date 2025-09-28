# RankUp - Social Photo Ranking App

## Project Overview
A social media photo app focused on popularity rankings and user engagement. Features multiple ranking categories, status badges based on follower counts, and a tag system for fair competition among users.

## Recent Changes
- **Design Phase (Sept 28, 2025)**: Created comprehensive prototype with all core features
- Built status badge system with 5 tiers (Regular → Small Creator → Creator → Cult → Celebrity)  
- Implemented ranking leaderboards (All Time, Rising Star, Weekly)
- Created interactive feed with engagement tracking
- Added stories feature with full-screen viewer
- Built user profiles with status progression tracking
- Designed mobile-first interface with bottom navigation

## User Preferences
- Focus on gamification through ranking systems
- Instagram-like interface with engagement-based popularity metrics
- Status progression based on follower thresholds
- Tag system allowing 4-5 content categories per user
- Stories feature with view/like tracking for ranking boosts

## Project Architecture
- **Frontend**: React with TypeScript, Tailwind CSS, Shadcn components
- **Routing**: Wouter for client-side navigation
- **State**: React hooks with TanStack Query for future API integration
- **Storage**: Currently using mock data, designed for future backend integration
- **File Storage**: Note - User dismissed Dropbox integration. For future file upload implementation, will need to either:
  1. Ask user to complete Dropbox authorization flow, or
  2. Request alternative storage credentials (AWS S3, Cloudinary, etc.) to store as secrets

## Key Features Implemented
- Status badge system with tier-based colors
- Interactive post cards with like/comment/share
- Ranking leaderboards with position tracking
- Story creation and viewing system
- User profile management
- Tag-based content categorization
- Dark/light theme support
- Mobile-responsive design

## Next Steps for Full Application
- Backend API development for user management
- Real-time ranking calculation algorithms
- File upload system (pending storage solution)
- Notification system for engagement
- Tag submission and approval system
- Mutual follow messaging feature