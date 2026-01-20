interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

interface DataSquareProps {
  title?: string;
  data: Post | null;
  isLoading?: boolean;
  metadata?: {
    source?: "cache" | "network";
    timestamp?: number;
    cacheStatus?: string;
    fetchCount?: number;
  };
  persistenceInfo?: {
    storageKey?: string;
    showRefreshButton?: boolean;
  };
}

export function DataSquare({
  title,
  data,
  isLoading,
  metadata,
  persistenceInfo,
}: DataSquareProps) {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="border-2 border-gray-300 rounded-lg p-6 bg-white shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        {metadata?.source && (
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              metadata.source === "cache"
                ? "bg-green-100 text-green-800"
                : "bg-blue-100 text-blue-800"
            }`}
          >
            {metadata.source === "cache" ? "From Cache" : "From Network"}
          </span>
        )}
      </div>

      {metadata && (
        <div className="mb-4 space-y-1 text-sm text-gray-600">
          {metadata.timestamp && (
            <div>
              <strong>Updated at:</strong>{" "}
              {new Date(metadata.timestamp).toLocaleTimeString()}
            </div>
          )}
          {metadata.fetchCount !== undefined && (
            <div>
              <strong>Network fetches:</strong> {metadata.fetchCount}
            </div>
          )}
          {metadata.cacheStatus && (
            <div>
              <strong>Cache status:</strong> {metadata.cacheStatus}
            </div>
          )}
        </div>
      )}

      {persistenceInfo?.storageKey && (
        <div className="mb-4 p-3 bg-purple-50 rounded border border-purple-200">
          <div className="text-sm text-purple-800 mb-2">
            <strong>Storage Key:</strong> <code className="bg-purple-100 px-2 py-1 rounded">{persistenceInfo.storageKey}</code>
          </div>
          {persistenceInfo.showRefreshButton && (
            <button
              onClick={handleRefresh}
              className="w-full px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors font-medium"
            >
              🔄 Refresh Page
            </button>
          )}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-4/6"></div>
        </div>
      ) : data ? (
        <pre className="bg-gray-50 p-4 rounded overflow-auto text-sm border border-gray-200">
          {JSON.stringify(data, null, 2)}
        </pre>
      ) : (
        <div className="text-gray-400 text-center py-8 border-2 border-dashed border-gray-200 rounded">
          No data yet
        </div>
      )}
    </div>
  );
}
