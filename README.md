# Zustand + TanStack Query Demo

A demonstration project showcasing three complementary state management solutions in React, each serving a distinct purpose in the data flow hierarchy.

## 🎯 What This Demo Shows

This application demonstrates the different layers of state management:

1. **TanStack Query** - Server state caching layer
2. **Zustand** - Global client state in memory
3. **Zustand + Persist** - Long-term persistent storage

## 🚀 Tech Stack

- **[Remix](https://remix.run)** - React framework
- **[TanStack Query](https://tanstack.com/query)** - Server state management
- **[Zustand](https://github.com/pmndrs/zustand)** - Client state management
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling
- **[Vite](https://vitejs.dev/)** - Build tool

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd zustand-demo

# Install dependencies
yarn install
```

## 🏃 Running the Project

```bash
# Development mode
yarn dev

# Build for production
yarn build

# Start production server
yarn start

# Type checking
yarn typecheck
```

The app will be available at `http://localhost:5173`

## 🎓 Key Concepts

### TanStack Query - Server State Cache
- Manages server-side data fetching and caching
- 30-second cache window with automatic background refetching
- Deduplication of requests
- Network fetch tracking and optimization

### Zustand - Global Client State
- Lightweight global state management (no providers needed)
- Accessible from any component
- Volatile (clears on page refresh)
- Zero boilerplate

### Zustand + Persist Middleware
- Long-term data persistence using localStorage
- Survives page refreshes
- Manual persistence control
- Perfect for user preferences and settings

## 💡 When to Use Each

### TanStack Query
✅ Server data (REST APIs, GraphQL)  
✅ Data that changes on the server  
✅ Frequent refetching needed  
**Example:** User profiles, posts, comments

### Zustand (Volatile)
✅ UI state (modals, tabs, selections)  
✅ Form state (temporary)  
✅ Shopping cart (session-only)  
**Example:** Sidebar open/closed, current theme

### Zustand Persist
✅ User preferences  
✅ Settings and configurations  
✅ Draft content (auto-save)  
**Example:** Language preference, dark mode, saved searches

## 🗂️ Project Structure

```
├── app/
│   ├── routes/
│   │   └── _index.tsx          # Main demo page
│   ├── components/
│   │   ├── DataSquare.tsx      # Display component
│   │   ├── GlobalStateViewer.tsx # Global state display
│   │   └── LoadingSkeleton.tsx  # Loading UI
│   ├── lib/
│   │   ├── query-client.ts      # TanStack Query config
│   │   └── stores/
│   │       ├── dataStore.ts     # Zustand volatile store
│   │       └── persistedStore.ts # Zustand persisted store
│   └── root.tsx
├── package.json
└── README.md
```

## 🔧 Configuration

### TanStack Query Settings
```typescript
staleTime: 30000  // Cache for 30 seconds
gcTime: 60000     // Keep in memory for 60 seconds
```

### Zustand Persist Storage Key
```typescript
name: 'demo-storage' // localStorage key
```

## 🎬 Demo Flow

1. **Fetch data** - Click Post buttons to fetch from JSONPlaceholder API
2. **Cache demonstration** - Return to same post within 30s to see instant cache retrieval
3. **Global state** - Save to Zustand to see header update across components
4. **Persistence** - Persist to storage and refresh page to see data survive

## 📚 Learn More

- [TanStack Query Documentation](https://tanstack.com/query)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Remix Documentation](https://remix.run/docs)

## 📝 Additional Notes

See [PRESENTATION_NOTES.md](./PRESENTATION_NOTES.md) for detailed presentation script and Q&A.

## 📄 License

MIT

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
