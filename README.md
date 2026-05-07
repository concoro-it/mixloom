# Mixloom (iOS-first MVP)

Mixloom is a gamified cocktail discovery and mastery app: "Untappd meets Duolingo for cocktails."

## Stack

- Expo SDK 52 + Expo Router
- React Native + TypeScript
- Supabase (Postgres, Auth, Edge Functions, Storage)
- Zustand + React Query
- NativeWind token-ready setup
- Reanimated/Moti-ready

## Implemented in this scaffold

- File-based route tree matching MVP information architecture
- Auth screens: login/register + 8-step Palate DNA onboarding quiz
- Tab screens: home, explore, check-in flow, journey, profile
- Supporting screens: cocktail detail, badge detail, my bar, story, leaderboard, settings, party mode
- Monochrome design token system aligned to your rules
- Core domain typings + mock recommendation/check-in data
- Leveling helpers and quiz scoring logic
- Supabase SQL migration for core schema + RLS policies
- Supabase Edge Function stubs:
  - `process-checkin`
  - `get-recommendations`
  - `generate-share-card`
  - `streak-check`
  - `daily-challenge-rotation`

## Getting started

1. Install dependencies:
   - `npm install`
2. Start dev server:
   - `npm run start`
3. Configure environment variables:
   - `EXPO_PUBLIC_SUPABASE_URL`
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY`

## Next implementation steps

1. Replace mock auth actions with Supabase auth (Apple, Google, email).
2. Replace mock feed/recommendations with `get-recommendations` edge function + pgvector query.
3. Wire check-in flow to persist in `checkins` and invoke `process-checkin`.
4. Add fonts (`Inter`, `JetBrains Mono`) with `expo-font` and lock typography at runtime.
5. Implement radar chart component for Palate DNA (profile + quiz completion).
6. Add PostHog event instrumentation for WAC and key loops.
