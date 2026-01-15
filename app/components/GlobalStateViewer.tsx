import { useDataStore } from "~/lib/stores/dataStore";

export function GlobalStateViewer() {
  const fetchedData = useDataStore((state) => state.fetchedData);

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-6 shadow-lg">
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Global State Viewer (Zustand)</h2>
          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                fetchedData
                  ? "bg-green-400 text-green-900"
                  : "bg-gray-400 text-gray-700"
              }`}
            >
              {fetchedData ? "✓ Data Present" : "○ Empty"}
            </span>
          </div>
        </div>
        {fetchedData && (
          <div className="mt-2 text-sm bg-white/10 rounded p-3 backdrop-blur-sm">
            <div className="font-mono">
              <p><strong>ID:</strong> {fetchedData.id}</p>
              <p><strong>Title:</strong> {fetchedData.title}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
