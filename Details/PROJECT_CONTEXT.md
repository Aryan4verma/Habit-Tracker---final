# PROJECT_CONTEXT.md

> **Purpose**
>
> This document is the single source of implementation context for all AI coding agents.
> Read this document before making any changes.
> Follow the locked architecture and development rules.
> Do not redesign or reinterpret approved product decisions.
> Refer to detailed markdown files only when implementation requires additional information.

---

# 1. Project Identity

## Project Name
Habit Garden

## Purpose
A premium habit-tracking application that motivates users through a living garden where consistent habits grow a tree and missed habits gradually cause decay.

## Core Philosophy

- Consistency over perfection
- Progress should be visual
- Calm, premium, distraction-free UX
- Gamification should encourage, not punish
- Simplicity before feature expansion

## Target Users

- Students
- Professionals
- Productivity enthusiasts
- Self-improvement users

---

# 2. Tech Stack

## Frontend

- React Native (Expo)
- TypeScript

## Backend

- Supabase

## Database

- PostgreSQL (Supabase)

## Authentication

- Supabase Auth
- Email
- Google OAuth

## State Management

- Zustand

## Styling

- NativeWind / Tailwind
- Design Tokens

## Animation

- React Native Reanimated
- Lottie
- React Three Fiber (3D tree only)

## Routing

- Expo Router

## Deployment

- Expo EAS
- Supabase Cloud

## Tooling

- ESLint
- Prettier
- Husky
- GitHub

---

# 3. Locked Architecture

These rules MUST NOT change.

- Feature-first architecture
- React + TypeScript only
- Expo Router
- Zustand global state
- Supabase backend
- Shared component library
- Shared hooks
- Shared utilities
- Strict typing
- No duplicated logic
- Thin screens
- Business logic inside services
- API access only through service layer
- No direct database calls from UI
- Reusable components only
- Mobile-first

---

# 4. Folder Rules

Project structure follows:

app/
components/
features/
hooks/
services/
store/
lib/
types/
utils/
assets/
constants/

Rules

- Features own their business logic.
- Shared UI goes into components.
- Services contain backend communication.
- Store contains global state only.
- Never place business logic inside UI components.

---

# 5. Navigation Map

Routes

- /
- /login
- /onboarding
- /garden
- /habits/new
- /meditation
- /focus
- /freeze
- /history
- /weekly-summary
- /profile
- /settings

Bottom Navigation

- Garden
- History
- Focus
- Profile

---

# 6. Core Features

- Authentication
- Onboarding
- Goal selection
- Habit management
- Daily habit tracking
- Tree growth
- Tree decay
- Freeze tokens
- Pomodoro timer
- Meditation
- Calendar history
- Weekly summary
- Progress analytics
- User profile
- Notifications
- Theme switching
- Data sync

---

# 7. Shared Components

- PrimaryButton
- SecondaryButton
- IconButton
- Card
- StatCard
- HabitCard
- TreeCard
- ProgressRing
- ProgressBar
- CalendarHeatmap
- BottomNavigation
- TopHeader
- ScreenContainer
- EmptyState
- LoadingState
- ErrorState
- Modal
- Sheet
- Badge
- Chip
- Avatar
- FloatingActionButton

Always reuse before creating new components.

---

# 8. Design Rules

Theme

Dark Forest Premium

Primary

Forest Green

Accent

Gold

Background

Near Black

Cards

Rounded

Soft elevation

Typography

Modern serif for hero headings

Clean sans-serif elsewhere

Spacing

Consistent 8-point spacing system

Animation

Smooth
Subtle
Meaningful

No excessive motion.

UI Principles

- Minimal
- Elegant
- Calm
- High whitespace quality
- Visual hierarchy first
- No clutter
- Tree is always the visual hero

Never redesign approved Stitch layouts.

---

# 9. Backend Rules

Backend owns

- Validation
- Business rules
- Tree calculations
- Freeze rules
- Authentication
- Permissions

Frontend must never bypass backend rules.

---

# 10. Database Snapshot

users
User accounts

goals
Selected onboarding goals

habits
Habit definitions

habit_logs
Daily completion history

tree_state
Current garden status

freeze_tokens
Available freeze tokens

freeze_events
Freeze history

focus_sessions
Pomodoro history

meditation_sessions
Meditation history

weekly_summaries
Weekly analytics

settings
User preferences

notifications
Notification settings

---

# 11. API Snapshot

Auth

- signup
- login
- logout
- me

Goals

- list
- create
- update
- delete

Habits

- list
- create
- update
- delete

Habit Logs

- today
- history
- create
- update

Tree

- state
- update

Freeze

- balance
- apply
- history

Focus

- create
- history

Meditation

- create
- history

Summary

- weekly

Settings

- get
- update

---

# 12. State Management

Global

- User
- Auth
- Theme
- Garden
- Habits
- Notifications
- Settings

Local

- Forms
- Dialogs
- Temporary UI state

Never duplicate backend state locally.

---

# 13. Performance Rules

- Lazy load screens
- Memoize expensive components
- Virtualize long lists
- Optimize image loading
- Avoid unnecessary renders
- Cache API requests
- Keep bundle size small
- Minimize 3D rendering cost

---

# 14. Security Rules

- Validate all input
- Authenticate every protected request
- Authorize every resource
- Use Row Level Security
- Never expose secrets
- HTTPS only
- Sanitize user input
- Secure session storage
- Backend enforces freeze logic
- Backend enforces ownership

---

# 15. Accessibility Rules

- Accessible labels
- Keyboard support where applicable
- Screen reader friendly
- High color contrast
- Touch targets >=44px
- Dynamic text support
- Visible focus states

---

# 16. Development Rules

- Never duplicate components
- Prefer composition
- Prefer reusable hooks
- Keep pages thin
- Use shared services
- Keep business logic out of UI
- Never rename approved routes
- Never redesign approved Stitch UI
- Follow TypeScript strictly
- Build one feature at a time
- Test before moving forward
- Update Hands_Off.md after every completed milestone

---

# 17. MCP Rules

## Google Stitch MCP

Use for

- UI generation
- Layout refinement
- Component design
- Design consistency

Never

- Change navigation
- Change product flow
- Change feature set
- Change design philosophy
- Invent new screens

Google Stitch is the visual source of truth.

---

## Supabase MCP

Use for

- Schema
- Auth
- Storage
- Database
- RLS
- SQL migrations

Never

- Modify business rules
- Rename tables
- Break existing API contracts
- Remove RLS
- Change primary keys without migration

Supabase is the backend source of truth.

---

# 18. AI Working Rules

Before every task

□ Read PROJECT_CONTEXT.md

□ Read Hands_Off.md

□ Identify affected feature

□ Check shared components

□ Check existing services

□ Reuse before creating

□ Follow locked architecture

□ Keep implementation modular

□ Do not redesign UI

□ Do not change routes

□ Do not duplicate logic

□ Update Hands_Off.md

□ Stop after completing requested scope

When uncertain:

- Ask instead of assuming.
- Prefer existing architecture over new patterns.
- Preserve consistency over creativity.