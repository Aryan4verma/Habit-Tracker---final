Frontend

Recommended: Expo React Native + TypeScript

Why:

Mobile-first app fits the use case
Faster iteration
Easy animations and cross-platform support
Good ecosystem for habit apps

Key libraries:

React Navigation
Zustand or Redux Toolkit
React Native Reanimated
Lottie for lightweight animations
Three.js / React Three Fiber only if needed for 3D tree rendering
Date/time utilities for habit resets
Backend

Recommended MVP: Supabase or Firebase

Choose one:

Supabase: better SQL structure, easier analytics, Postgres
Firebase: simpler auth + sync + realtime, easier for quick MVP

Best practical choice for your app: Supabase

Better for habit/history queries
Easier to manage structured analytics
Good for future premium and reporting features
Database

Use Postgres if using Supabase.

Store:

users
goals
habits
habit_logs
freeze_tokens
freeze_events
focus_sessions
meditation_sessions
weekly_summaries
notifications
settings
tree_state
Authentication
Email/password
Google sign-in
Optional OTP later
Session-based secure login
Support multi-device sync
Storage
User profile images
Tree assets / 3D model files
Animation files
Optional backup exports

Use:

Supabase Storage or Firebase Storage
Hosting
Frontend: Vercel or Netlify for web preview
Mobile build: Expo EAS
Backend: Supabase hosted
Assets/CDN: built-in storage CDN
Third-party APIs
Auth provider
Push notifications
Analytics
3D/animation assets
Optional AI for smart habit suggestions later