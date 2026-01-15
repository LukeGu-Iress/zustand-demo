import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import type { MetaFunction } from "@remix-run/node";
import { DataSquare } from "~/components/DataSquare";
import { GlobalStateViewer } from "~/components/GlobalStateViewer";
import { useDataStore } from "~/lib/stores/dataStore";
import { usePersistedStore } from "~/lib/stores/persistedStore";

export const meta: MetaFunction = () => {
  return [
    { title: "Remix + Zustand + TanStack Query Demo" },
    { name: "description", content: "Demo showing cache, state, and persistence" },
  ];
};

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

async function fetchPost(postId: number): Promise<Post> {
  console.log(`[Network Request] Fetching post ${postId} from API`);
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch post");
  }
  return response.json();
}

export default function Index() {
  const [cacheTimeRemaining, setCacheTimeRemaining] = useState<number | null>(null);
  const [postId, setPostId] = useState(1);
  const [networkFetchCount, setNetworkFetchCount] = useState(0);
  
  const { data, dataUpdatedAt, isFetching, status, fetchStatus } = useQuery({
    queryKey: ["post", postId],
    queryFn: () => fetchPost(postId),
  });

  const { fetchedData, setFetchedData } = useDataStore();
  const { persistedData, setPersistedData } = usePersistedStore();

  // Track actual network fetches (not cache hits)
  useEffect(() => {
    if (fetchStatus === "fetching") {
      setNetworkFetchCount((prev) => prev + 1);
    }
  }, [fetchStatus]);

  // Cache countdown timer
  useEffect(() => {
    if (dataUpdatedAt) {
      const interval = setInterval(() => {
        const elapsed = Date.now() - dataUpdatedAt;
        const remaining = Math.max(0, 30 - Math.floor(elapsed / 1000));
        setCacheTimeRemaining(remaining);
        
        if (remaining === 0) {
          clearInterval(interval);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [dataUpdatedAt]);

  const handleFetchNew = () => {
    setPostId(prev => prev + 1);
  };

  const handleGoToPost = (id: number) => {
    setPostId(id);
  };

  const handleSaveToZustand = () => {
    if (data) {
      setFetchedData(data);
    }
  };

  const handlePersist = () => {
    if (fetchedData) {
      setPersistedData(fetchedData);
    }
  };

  const handleClearPersisted = () => {
    setPersistedData(null);
  };

  const isFromCache = dataUpdatedAt && (Date.now() - dataUpdatedAt) < 30000;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <GlobalStateViewer />
      
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Remix + Zustand + TanStack Query
          </h1>
          <p className="text-lg text-gray-600">
            Vertical Flowchart: Cache → Global State → Persisted Storage
          </p>
        </header>

        {/* Step 1: TanStack Query Cache */}
        <section className="mb-8">
          <div className="flex items-center mb-4">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800">
                1. TanStack Query Cache (30s)
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Current Post ID: <span className="font-semibold text-blue-600">#{postId}</span>
              </p>
              {cacheTimeRemaining !== null && dataUpdatedAt && (
                <p className="text-sm text-gray-600 mt-1">
                  {cacheTimeRemaining > 0 ? (
                    <span className="text-green-600 font-semibold">
                      Cache expires in: {cacheTimeRemaining}s
                    </span>
                  ) : (
                    <span className="text-orange-600 font-semibold">
                      Cache expired - next fetch will hit network
                    </span>
                  )}
                </p>
              )}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => handleGoToPost(1)}
                disabled={isFetching}
                className={`px-6 py-3 rounded-lg transition-colors font-semibold shadow-md ${
                  postId === 1
                    ? "bg-blue-700 text-white"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                } disabled:bg-gray-400 disabled:cursor-not-allowed`}
              >
                Post #1
              </button>
              <button
                onClick={() => handleGoToPost(2)}
                disabled={isFetching}
                className={`px-6 py-3 rounded-lg transition-colors font-semibold shadow-md ${
                  postId === 2
                    ? "bg-blue-700 text-white"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                } disabled:bg-gray-400 disabled:cursor-not-allowed`}
              >
                Post #2
              </button>
              <button
                onClick={() => handleGoToPost(3)}
                disabled={isFetching}
                className={`px-6 py-3 rounded-lg transition-colors font-semibold shadow-md ${
                  postId === 3
                    ? "bg-blue-700 text-white"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                } disabled:bg-gray-400 disabled:cursor-not-allowed`}
              >
                Post #3
              </button>
            </div>
          </div>
          
          <DataSquare
            title="Square 1: Query Cache"
            data={data || null}
            isLoading={isFetching}
            metadata={{
              source: isFromCache && data ? "cache" : "network",
              timestamp: dataUpdatedAt,
              fetchCount: networkFetchCount,
              cacheStatus: data
                ? isFromCache
                  ? "Fresh (from cache)"
                  : "Stale (from network)"
                : "No data",
            }}
          />
          
          <div className="flex justify-center my-6">
            <div className="text-4xl text-gray-400">↓</div>
          </div>
        </section>

        {/* Step 2: Zustand Global State */}
        <section className="mb-8">
          <div className="flex items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800 flex-1">
              2. Zustand Global State (Volatile)
            </h2>
            <button
              onClick={handleSaveToZustand}
              disabled={!data}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-semibold shadow-md"
            >
              Save to Zustand
            </button>
          </div>
          
          <DataSquare
            title="Square 2: Global State (RAM)"
            data={fetchedData}
          />
          
          <div className="flex justify-center my-6">
            <div className="text-4xl text-gray-400">↓</div>
          </div>
        </section>

        {/* Step 3: Persisted Storage */}
        <section className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-2xl font-bold text-gray-800 flex-1">
              3. Persisted Storage (localStorage)
            </h2>
            <button
              onClick={handleClearPersisted}
              disabled={!persistedData}
              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-semibold shadow-md"
            >
              Clear Data
            </button>
            <button
              onClick={handlePersist}
              disabled={!fetchedData}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-semibold shadow-md"
            >
              Persist Store
            </button>
          </div>
          
          <DataSquare
            title="Square 3: Persisted Data"
            data={persistedData}
            persistenceInfo={{
              storageKey: "demo-storage",
              showRefreshButton: true,
            }}
          />
        </section>

        {/* Instructions */}
        <section className="mt-12 bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
          <h3 className="text-xl font-bold text-blue-900 mb-3">How to Test</h3>
          <ol className="space-y-2 text-blue-800">
            <li>
              <strong>1.</strong> Click "Post #1", then "Post #2", then back to "Post #1" within 30s - the second visit to Post #1 will be instant (from cache) and won't increment network fetch count
            </li>
            <li>
              <strong>2.</strong> Click "Save to Zustand" - copies data to global state (check header)
            </li>
            <li>
              <strong>3.</strong> Click "Persist Store" - saves to localStorage
            </li>
            <li>
              <strong>4.</strong> Click "🔄 Refresh Page" - Squares 1 & 2 clear, Square 3 retains data
            </li>
          </ol>
        </section>
      </div>
    </div>
  );
}
