import { Search as SearchIcon } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Search() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search-results?q=${encodeURIComponent(query)}`);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    navigate(`/search-results?q=${encodeURIComponent(suggestion)}`);
  };

  return (
    <div className="flex flex-col h-screen bg-white pb-24">
      {/* Header with Search Bar */}
      <div className="px-4 py-6 border-b border-gray-100">
        <form onSubmit={handleSearch} className="mb-4">
          <div className="flex items-center bg-gray-100 rounded-full px-4 py-3">
            <SearchIcon className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search restaurants, salons, cafés..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="ml-3 flex-1 bg-transparent text-gray-700 placeholder-gray-400 outline-none text-sm"
              autoFocus
            />
          </div>
        </form>
      </div>

      {/* Search Suggestions or Empty State */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {query.trim() === "" ? (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Popular Searches
            </h2>
            <div className="space-y-2">
              {[
                "Restaurants",
                "Cafés",
                "Nail Artists",
                "Beauty Salons",
                "Gyms",
                "Spas",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
