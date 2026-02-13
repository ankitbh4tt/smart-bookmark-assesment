# Smart Bookmark App

This project was built as part of a technical assessment. The goal was to build a small but correct app that handles authentication, data privacy, and realtime updates properly.

It uses Next.js 16 (App Router), Supabase, and Tailwind CSS.

---

## Live Demo

**[Insert Vercel URL Here]**

---

## Core Features

- Sign in with **Google OAuth only** (no email/password)
- Add bookmark (Title + URL)
- Delete bookmark
- Bookmarks are private per user
- Realtime sync across tabs without page refresh
- Deployed on Vercel

---

## Tech Stack & Decisions

### Next.js 16 (App Router)

I used the App Router instead of the Pages Router because it supports Server Components and makes it easier to handle authentication on the server.

In `page.tsx`, I check `supabase.auth.getUser()` server-side before rendering the dashboard. This prevents flashing protected content to unauthenticated users.

### Supabase

- **Postgres** → Database
- **Auth** → Google OAuth
- **Realtime** → `postgres_changes` WebSocket subscriptions
- **Row Level Security (RLS)** → Enforces per-user data isolation

### Tailwind CSS

Used for fast, scoped styling without adding a separate design system.

---

## Architecture Overview

The app is split between server-side auth handling and client-side realtime logic.

### 1. Server Entry (`page.tsx`)

- Checks authentication using `supabase.auth.getUser()`
- If not logged in → shows login UI
- If logged in → renders the `Dashboard` component

### 2. Client State (`Dashboard.tsx`)

- This is where the bookmark state lives
- Calls `useBookmarks(userId)` **once**
- Passes `bookmarks`, `createBookmark`, and `deleteBookmark` down to:
  - `BookmarkForm`
  - `BookmarkList`

The key rule I followed:  
**Realtime subscription must be mounted once per user session.**

---

## Realtime Sync (No Manual Refetching)

The app subscribes to PostgreSQL `INSERT` and `DELETE` events on the `bookmarks` table.

- I do not manually call `fetchBookmarks()` after inserting.
- Instead, I wait for the database event to update the UI.
- The subscription is created in a single `useEffect` with proper cleanup.
- This avoids duplicate listeners or orphaned subscriptions.

Because it listens to database events:

- Add in Tab A → shows in Tab B instantly
- Delete in one browser → disappears in the other

---

## Security & Data Privacy (RLS)

Data isolation is enforced at the database level using Row Level Security.

Policies:

```sql
auth.uid() = user_id
```

This applies to:

- SELECT
- INSERT
- DELETE

Even if someone tries to manually modify requests in the browser console, Postgres only returns rows that belong to that user.

There is no custom API middleware needed for isolation.

---

## Deployment & Testing

The app is deployed on **Vercel**.

For production OAuth, the Vercel URL was added to the Supabase Auth redirect settings.

### Testing Strategy

I manually tested:

- Cross-tab sync (two tabs in the same browser)
- Cross-browser sync (Chrome + Firefox)
- Multi-user isolation (two different Google accounts in incognito)

This helped catch subscription lifecycle issues early.

---

## Problems Faced & Solutions

### The Double-Subscription Bug

Initially, I called `useBookmarks()` inside both `<BookmarkForm />` and `<BookmarkList />`.

**What went wrong:**

- Two WebSocket subscriptions were created
- Two separate state stores existed
- Realtime updates behaved inconsistently

**Symptom:**

Adding a bookmark sometimes wouldn’t show up immediately in the list without a refresh.

**Fix:**

I lifted the state up into `<Dashboard />` and mounted `useBookmarks()` once.  
Now there is a single source of truth and a single realtime subscription per user.

This stabilized all cross-tab updates.

---

## Local Setup

### 1. Clone

```bash
git clone https://github.com/your-username/smart-bookmark.git
cd smart-bookmark
npm install
```

### 2. Configure Environment

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Run

```bash
npm run dev
```
