# Portfolio Project - Codebase Context

## Project Overview

**Project Name:** Shanne Marvin Calimlim — Portfolio  
**Description:** A personal portfolio website showcasing projects, academic journey, technical skills, and contact information. Dark navy-themed design with blue accents.

**Architecture:**
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS 4
- **Deployment:** Static / Vercel

## Tech Stack

### Core Technologies
- **Framework:** Next.js 16.2.0 (App Router)
- **React:** 19.2.4
- **TypeScript:** 5.x
- **Styling:** Tailwind CSS 4

## Design Tokens

| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#09081A` | Page background |
| Box fills | `#174D7E` | Cards, containers |
| Glow borders | `#174D7E` | Glowing border effects |
| Footer fill | `#060B18` | Footer/CTA section background |
| Accent | `#54A9F3` | Title highlights, links, active tabs |
| Text primary | `#FFFFFF` | Body text |

## Project Structure

```
portfolio-project/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (Navbar + Footer CTA)
│   ├── page.tsx                  # Home page (Hero, About, Journey, Skills)
│   ├── globals.css               # Global styles & design tokens
│   ├── projects/
│   │   ├── page.tsx              # Projects listing (filter tabs + grid)
│   │   └── [slug]/
│   │       └── page.tsx          # Individual project detail view
│   ├── feedback/
│   │   └── page.tsx              # Feedback / testimonials
│   └── contact/
│       └── page.tsx              # Contact form
├── components/                   # Shared components
│   ├── layout/
│   │   ├── navbar.tsx            # Top navigation bar
│   │   └── footer-cta.tsx        # CTA footer ("Let's connect...")
│   └── ui/                       # Reusable UI primitives
├── lib/                          # Utilities & data
│   └── data.ts                   # Static project/skills data
├── public/                       # Static assets (images, icons)
└── .claude/                      # AI context files
```

## Pages

### 1. Home (`/`)
- Hero section with photo, name, title ("Web Developer • UI Engineer")
- "View My Work" and "Contact Me" CTAs
- About Me section
- Academic Journey timeline (TUP, Euroking Institute, Manuel A. Roxas HS)
- Technical Skills section (Design & Creative Tools, Web Dev & Engineering)
- Footer CTA

### 2. Projects (`/projects`)
- Filter tabs: All, Web, Mobile, Desktop, Others
- Project card grid with thumbnails
- Footer CTA

### 3. Project Detail (`/projects/[slug]`)
- Back navigation
- Project title, role, date, tools
- Tech stack badges
- Project image/screenshot
- Description section
- Key Contributions list
- Featured Projects carousel
- Footer CTA

### 4. Feedback (`/feedback`)
- Testimonial cards with star ratings
- Footer CTA

### 5. Contact (`/contact`)
- Description text
- Social media links
- Contact form (Name, Email, Subject, Message)
- "Send Message" button

## Navigation
Persistent top navbar across all pages:
- Tabs: Home, About, Projects, Feedback, Contact
- "Let's Talk" CTA button (links to Contact)
- Clients appear in the global sidebar for quick navigation

### 4. Public Share Links
- Public users can access `/share/[username]` to record and send messages
- Share links are managed via `share_links` table
- Supports expiration and recording limits

### 5. Post/Feed Features
- Create posts from recordings
- Generate post content using AI
- Share posts publicly
- Feed view for browsing content

### 6. Logs (Mixed Recordings)
- Combine multiple recordings into a single log
- Generate combined summaries and highlights
- Mix audio files together
- Organize recordings by client or topic

## API Structure

### Next.js API Routes (`app/api/`)

The Next.js API routes act as proxies to the FastAPI backend, handling:
- File transcoding (WebM → WAV)
- Request/response transformation
- Error handling

#### Authentication Routes (`app/api/auth/`)
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `POST /api/auth/forgot-password` - Password reset

#### Recording Routes (`app/api/recordings/`)
- `GET /api/recordings` - List recordings
- `GET /api/recordings/[filename]` - Get recording by filename
- `GET /api/recordings/audio/[filename]` - Get audio file
- `GET /api/recordings/content/[filename]` - Get recording content
- `POST /api/recordings/process/[filename]` - Process recording
- `POST /api/recordings/summarize/[filename]` - Summarize recording
- `POST /api/recordings/regenerate/[filename]` - Regenerate content

#### Post Routes (`app/api/posts/`)
- `GET /api/posts` - List posts
- `GET /api/posts/[postId]` - Get post by ID
- `POST /api/create-post` - Create new post
- `POST /api/generate-post-content` - Generate post content
- `POST /api/post-recording` - Post a recording
- `POST /api/post-multiple-recordings` - Post multiple recordings

#### Other Routes
- `POST /api/save-recording` - Save and process recording
- `POST /api/send-recording` - Send recording to owner
- `POST /api/mix-and-send` - Mix recordings and send as log
- `POST /api/summarize-all` - Summarize all recordings
- `POST /api/overall-summary` - Generate overall summary
- `POST /api/generate-insights` - Generate AI insights
- `GET /api/mind-map` - Generate mind map
- `GET /api/local-recordings` - Get local recordings

### React Query Hooks (`lib/api/`)

The application uses TanStack Query (React Query) for data fetching and caching.

#### Recordings API (`lib/api/recordings.ts`)
- `useProcessRecording()` - Upload and process recording
- `useRecordings(params)` - List recordings with filters
- `useRecording(recordingId)` - Get single recording
- `useUpdateRecording()` - Update recording metadata
- `useDeleteRecording()` - Delete recording
- `useMarkRecordingRead()` - Mark recording as read

#### Share Links API (`lib/api/share-links.ts`)
- `useOwnerByUsername(username)` - Get owner info from username

#### Feed API (`lib/api/feed.ts`)
- Feed-related queries and mutations

### API Client Configuration (`lib/api-client.ts`)

Base configuration for all API calls:
- Base URL: `${BACKEND_API_URL}/api/v1`
- Helper functions: `apiGet`, `apiPost`, `apiPostFormData`, `apiPut`, `apiDelete`
- Error handling and response transformation

### Type Definitions (`lib/api/types.ts`)

TypeScript types matching the FastAPI backend:
- `Recording`, `Transcription`, `Summary`, `Highlight`
- `RecordingListResponse`, `ProcessRecordingRequest`
- `UpdateRecordingRequest`, `ListRecordingsParams`
- Enums: `DispositionStatus`, `IntentType`, `RecordingStatus`

## Component Architecture

### Layout Structure

```
RootLayout (app/layout.tsx)
└── Home (app/page.tsx)
    ├── GlobalSidebar (components/global-sidebar.tsx)
    ├── MainContent (components/main-content.tsx)
    │   └── [Active View Component]
    └── BottomNavigation (components/bottom-navigation.tsx)
```

### Global Sidebar (`components/global-sidebar.tsx`)
- Fixed-width navigation column (64px)
- Global items: Recording Logs, Posts, Notifications
- Client avatars (color-coded with initials)
- Recording Hub button
- Auth navigation

### Main Content (`components/main-content.tsx`)
- Renders active view based on `activeTab` prop
- Handles view switching
- Responsive layout with mobile support

### View Components (`components/views/`)
Each view is a self-contained component:
- `home-view.tsx` - Dashboard
- `recording-logs-view.tsx` - Recording list
- `recording-hub-view.tsx` - Recording management
- `feed-view.tsx` - Social feed
- `messages-view.tsx` - Messages
- `search-view.tsx` - Search
- `notifications-view.tsx` - Notifications
- `profile-view.tsx` - Profile
- `creator-studio-view.tsx` - Content creation
- `public-share-view.tsx` - Public share page

### UI Component Library (`components/ui/`)
Radix UI primitives with custom styling:
- Form components: `button`, `input`, `textarea`, `select`, `checkbox`, `radio-group`
- Layout: `card`, `sheet`, `dialog`, `drawer`, `tabs`, `accordion`
- Feedback: `toast`, `alert`, `progress`, `spinner`
- Navigation: `dropdown-menu`, `context-menu`, `navigation-menu`
- Data display: `table`, `badge`, `avatar`, `skeleton`
- Overlay: `popover`, `tooltip`, `hover-card`

### Feature Components

#### Feed Components (`components/feed/`)
- `feed-page.tsx` - Main feed page
- `post-card.tsx` - Post display card
- `audio-controller.tsx` - Audio playback controls
- `floating-audio-player.tsx` - Floating audio player

#### Post Components (`components/posts/`)
- `desktop-post-card.tsx` - Desktop post card
- `filters-popover.tsx` - Filter controls

#### Voice Memos (`components/voice-memos/`)
- Recording interface components
- Audio playback components

### Providers (`components/providers/`)
- `query-provider.tsx` - TanStack Query provider
- `theme-provider.tsx` - Theme management

## Database Schema Summary

For full schema documentation, see `docs/DATABASE_SCHEMA.md`.

### Core Entities

1. **users** - Owner and public user accounts
   - Types: `owner`, `public`
   - Username for share URLs
   - Email, display name, avatar

2. **clients** - Organizations/clients
   - Associated with owners
   - Color and initial for UI

3. **recordings** - Audio recordings
   - Status: `recorded`, `transcribed`, `summarized`, `processed`
   - Disposition: `Follow Up`, `Inquiry`, `In Progress`, `Completed`, `Archived`
   - Intent: `Planning`, `Decision Making`, `Brainstorming`, `Review`, `Follow-up`
   - Metadata: JSONB for flexible data storage

4. **transcriptions** - Transcription text (1:1 with recordings)

5. **summaries** - AI-generated summaries (1:1 with recordings)

6. **highlights** - Key points (1:N with recordings)

7. **messages** - Conversation messages (1:N with recordings)

8. **logs** - Collections of multiple recordings

9. **log_recordings** - Junction table (N:M relationship)

10. **log_summaries** - Combined summaries for logs

11. **log_highlights** - Combined highlights for logs

12. **share_links** - Public share URL management

13. **processing_jobs** - Background job tracking

### Key Relationships

```
Users (Owners)
  ↓ (1:N)
Clients
  ↓ (1:N)
Recordings
  ↓ (1:1)
Transcriptions
  ↓ (1:1)
Summaries
  ↓ (1:N)
Highlights
  ↓ (1:N)
Messages
  ↓ (N:M)
Logs
```

## Development Patterns

### Data Fetching with React Query

```typescript
// Example: Fetch recordings
const { data, isLoading, error } = useRecordings({
  owner_id: "uuid",
  limit: 10,
  status: "processed"
});

// Example: Process recording
const mutation = useProcessRecording();
mutation.mutate({
  audio: file,
  owner_id: "uuid",
  title: "Recording Title"
});
```

### Component Organization

- **Views** (`components/views/`): Top-level page components
- **Feature Components** (`components/feed/`, `components/posts/`): Feature-specific components
- **UI Primitives** (`components/ui/`): Reusable UI components
- **Providers** (`components/providers/`): Context providers

### TypeScript Patterns

- All API types defined in `lib/api/types.ts`
- Strict TypeScript enabled
- Path aliases: `@/*` maps to project root

### Authentication Flow

1. User logs in via `POST /api/auth/login`
2. Token stored in HTTP-only cookie (`auth_token`)
3. Token verified on protected routes via `GET /api/auth/me`
4. Token sent as `Authorization: Bearer <token>` header to backend

### API Integration Pattern

1. Frontend calls Next.js API route (`/api/*`)
2. Next.js route proxies to FastAPI backend (`${BACKEND_API_URL}/api/v1/*`)
3. Response transformed and returned to frontend
4. React Query caches and manages state

### File Upload Pattern

1. User records audio (WebM format)
2. Frontend sends to Next.js API route
3. Next.js transcodes WebM → WAV
4. WAV file sent to FastAPI backend
5. Backend processes: transcribe → summarize → generate highlights
6. Response includes full recording with transcription, summary, highlights

## Configuration

### Environment Variables

Required environment variables:
- `BACKEND_API_URL` - FastAPI backend URL (server-side)
- `NEXT_PUBLIC_BACKEND_API_URL` - FastAPI backend URL (client-side)
- `GROQ_API_KEY` - Groq API key for AI services (backend)

### Next.js Configuration (`next.config.mjs`)

- TypeScript build errors ignored (for development)
- Images unoptimized
- Body size limit: 50MB (for file uploads)

### TypeScript Configuration (`tsconfig.json`)

- Target: ES6
- Module: ESNext
- JSX: react-jsx
- Strict mode enabled
- Path aliases: `@/*` → `./*`

### Build and Deployment

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start

# Lint
npm run lint
```

## Key Files Reference

### Core Application Files
- `app/layout.tsx` - Root layout with providers
- `app/page.tsx` - Home page entry point
- `components/main-content.tsx` - Main content router
- `components/global-sidebar.tsx` - Global navigation

### API Integration
- `lib/api-client.ts` - Base API client
- `lib/api/recordings.ts` - Recording hooks
- `lib/api/types.ts` - Type definitions
- `lib/api/share-links.ts` - Share link hooks

### Documentation
- `docs/API_INTEGRATION.md` - API integration guide
- `docs/DATABASE_SCHEMA.md` - Full database schema
- `API_DOCUMENTATION.md` - API endpoint documentation

## Common Tasks

### Adding a New View

1. Create component in `components/views/new-view.tsx`
2. Add route in `components/main-content.tsx`
3. Add navigation item in `components/global-sidebar.tsx` (if needed)

### Adding a New API Endpoint

1. Create Next.js route in `app/api/new-endpoint/route.ts`
2. Add React Query hook in `lib/api/new-feature.ts`
3. Add types in `lib/api/types.ts`
4. Use hook in components

### Adding a New UI Component

1. Create component in `components/ui/new-component.tsx`
2. Use Radix UI primitives if applicable
3. Style with Tailwind CSS
4. Export from component file

## Notes

- The backend (FastAPI) is in a separate repository
- Audio files are stored in `public/recordings/`
- All timestamps are in UTC
- UUIDs used for all primary keys
- Soft deletes implemented (`deleted_at` column)
- JSONB used for flexible metadata storage
- Service worker registered for PWA support
- Theme support via `next-themes`
