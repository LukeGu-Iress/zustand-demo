# Remix + Zustand + TanStack Query Demo Plan

**Goal:** Create a single-page Remix demo with vertical flowchart showing TanStack Query cache (30s), Zustand global state, and persisted storage. Uses `/posts/1` from JSONPlaceholder with cache countdown timer and global state viewer in header.

## Setup Steps

### 1. Initialize Remix Project with Yarn v4
- Run `npx create-remix@latest` selecting TypeScript and Vite
- Configure with `yarn set version stable`
- Run `yarn install`
- Add dependencies: `zustand`, `@tanstack/react-query`, `@tanstack/react-query-devtools`

### 2. Configure TanStack Query Client
- Create [app/lib/query-client.ts](app/lib/query-client.ts)
  - Set `staleTime: 30000` (30 seconds)
  - Set `gcTime: 60000`
- Set up `QueryClientProvider` + `ReactQueryDevtools` in [app/root.tsx](app/root.tsx)
- Handle SSR-safe hydration

### 3. Create Zustand Stores
- **Non-persisted store:** [app/lib/stores/dataStore.ts](app/lib/stores/dataStore.ts)
  - State: `fetchedData`, `setFetchedData`
  - For volatile state (clears on refresh)
  
- **Persisted store:** [app/lib/stores/persistedStore.ts](app/lib/stores/persistedStore.ts)
  - State: `persistedData`, `setPersistedData`
  - Use persist middleware
  - localStorage key: `'demo-storage'`

### 4. Build Display Components
- **[app/components/DataSquare.tsx](app/components/DataSquare.tsx)**
  - Display JSON data with syntax highlighting
  - Show status badges (Source: Cache/Network)
  - Display metadata (timestamp, cache status)
  
- **[app/components/LoadingSkeleton.tsx](app/components/LoadingSkeleton.tsx)**
  - Shimmer loading effect
  
- **[app/components/GlobalStateViewer.tsx](app/components/GlobalStateViewer.tsx)**
  - Read from `useDataStore`
  - Display in page header
  - Proves global state synchronization

### 5. Implement Flowchart Demo Page
**[app/routes/_index.tsx](app/routes/_index.tsx)**

#### Button 1: "Fetch Data"
- Trigger `useQuery` to fetch `https://jsonplaceholder.typicode.com/posts/1`
- Display in **Square 1** with:
  - Source badge: "From Cache" or "From Network"
  - `dataUpdatedAt` timestamp
  - Fetch counter (increments only on network requests)
  - Cache status indicators

#### Button 2: "Save to Zustand"
- Copy query data to non-persisted Zustand store (`useDataStore`)
- Display in **Square 2**
- Header `GlobalStateViewer` updates simultaneously

#### Button 3: "Persist Store"
- Copy data from `useDataStore` to `usePersistedStore`
- Display in **Square 3** with:
  - localStorage key name: `'demo-storage'`
  - "🔄 Refresh Page" button
  - Persistence instructions

### 6. Add Cache Countdown Timer
- Calculate: `30 - (Date.now() - dataUpdatedAt) / 1000`
- Display: "Cache expires in: {seconds}s"
- Update every second with `useEffect` + `setInterval`
- Show "Served from cache" vs "Fetching from network"

### 7. Add Persistence Verification
- Display localStorage key in Square 3
- "🔄 Refresh Page" button calls `window.location.reload()`
- On page load:
  - Check `usePersistedStore.persist.hasHydrated()`
  - Display persisted data immediately if exists
  - Squares 1 & 2 show empty after refresh
  - Square 3 retains data (proves persistence)

### 8. Style with Tailwind CSS
- Vertical flowchart layout
- Downward arrows between sections
- Color-coded borders:
  - Gray: empty state
  - Blue: loading
  - Green: success
- Syntax-highlighted JSON display
- Fixed header with `GlobalStateViewer`

## Demo Features

### TanStack Query Cache (30s)
- First click: Fetches from network
- Subsequent clicks within 30s: Serves from cache (instant, no loading)
- Visual indicators showing cache vs network
- Countdown timer showing cache expiration

### Zustand Global State
- Data stored in RAM (volatile)
- Accessible globally across components
- Header viewer proves synchronization
- Clears on page refresh

### Zustand Persist
- Data stored in localStorage
- Survives page refresh
- Manual trigger via Button 3
- Visual verification with refresh button

## Data Flow

TanStack Query (HTTP) → Square 1 (cache layer, 30s)
↓ Button 2
Zustand Store (RAM) → Square 2 (volatile state)
↓ Button 3
Persisted Store (localStorage) → Square 3 (persistent state)

## API Endpoint

- `https://jsonplaceholder.typicode.com/posts/1`
- Returns single post object with: `id`, `userId`, `title`, `body`
