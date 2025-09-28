# RankUp Photo App Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Instagram's clean interface combined with TikTok's engagement-focused design, emphasizing visual hierarchy for ranking systems and status differentiation.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Dark Mode: 220 15% 8% (background), 220 10% 95% (text)
- Light Mode: 0 0% 98% (background), 220 15% 15% (text)
- Brand Accent: 280 85% 60% (vibrant purple for rankings/status)

**Status Colors:**
- Celebrity: 45 100% 55% (gold)
- Cult: 330 85% 65% (magenta) 
- Creator: 200 85% 60% (blue)
- Small Creator: 120 60% 50% (green)
- Regular: 210 15% 60% (neutral gray)

### Typography
**Font Stack:** Inter (primary), SF Pro Display (headings)
- Headlines: 24-32px, bold weight
- Body text: 14-16px, regular weight
- Captions/metadata: 12-14px, medium weight
- Ranking numbers: 20-28px, bold weight

### Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, and 8 (p-2, m-4, gap-6, h-8)
- Consistent 4-unit padding for cards
- 6-unit gaps between major sections
- 2-unit spacing for tight elements

## Component Library

### Navigation
- Bottom tab bar with 5 tabs: Feed, Rankings, Upload, Stories, Profile
- Gradient status indicator bar below username showing current tier
- Floating action button for quick photo upload

### Feed Components
- Instagram-style photo cards with engagement metrics prominently displayed
- Ranking boost indicators showing recent position changes
- Tag badges with category-specific colors
- Interactive like/comment buttons with haptic feedback

### Ranking Displays
- Leaderboard cards with user avatars, follower counts, and trend arrows
- Three-tab system: All Time, Rising Star, Weekly
- Progress bars showing proximity to next status tier
- Medal/trophy icons for top performers

### Profile Elements
- Large status badge prominently displayed below profile photo
- Grid view of user posts with engagement overlays
- Tag selection interface with visual weight based on performance
- Follower milestone progress indicators

### Stories Interface
- Full-screen story viewer with engagement metrics overlay
- Story creation tools with ranking prediction preview
- View count and like aggregation for story performance

## Images
- **Profile Photos:** Circular avatars with status-colored borders
- **Post Images:** Square format (1:1 ratio) for consistency
- **Story Content:** Vertical format (9:16 ratio)
- **No Large Hero Image:** Interface focuses on user-generated content
- **Badge Graphics:** Custom status tier badges with metallic effects

## Key Design Principles
- **Gamification:** Visual feedback for every interaction affecting rankings
- **Status Visibility:** Clear hierarchy showing user achievement levels
- **Engagement Focus:** Metrics prominently displayed to encourage interaction
- **Content Priority:** User photos and videos as primary visual elements
- **Achievement Recognition:** Celebratory animations for status upgrades