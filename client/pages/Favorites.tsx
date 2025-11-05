import { Heart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { allPlaces } from "@/data/places";
import { useFavorites } from "@/context/FavoritesContext";

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  const favoritesList = allPlaces.filter((place) => favorites.has(place.id));

  return (
    <div className="flex flex-col h-screen bg-white pb-24">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-100">
        <Link to="/" className="inline-flex items-center text-gray-600 mb-4">
          <Heart className="w-5 h-5 fill-red-500 text-red-500" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Favorites</h1>
        <p className="text-sm text-gray-500 mt-1">
          {favoritesList.length} places saved
        </p>
      </div>

      {/* Favorites List */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {favoritesList.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="text-5xl mb-4">❤️</div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                No Favorites Yet
              </h2>
              <p className="text-gray-500 mb-6">
                Places you like will appear here
              </p>
              <Link
                to="/"
                className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-full transition-colors"
              >
                Explore Places
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {favoritesList.map((place) => (
              <div
                key={place.id}
                className="bg-white border border-gray-100 rounded-2xl p-4 flex gap-4 hover:shadow-md transition-shadow"
              >
                {/* Image */}
                <div className="flex-shrink-0">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-900 truncate">
                    {place.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">
                    {place.category} • {place.cuisine}
                  </p>

                  {/* Rating and Badge */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(place.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="text-sm font-semibold text-gray-700 ml-1">
                        {place.rating}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${place.badge.color}`}
                    >
                      {place.badge.text}
                    </span>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => toggleFavorite(place.id)}
                  className="flex-shrink-0 flex items-start justify-center pt-1"
                >
                  <Heart className="w-6 h-6 fill-red-500 text-red-500 hover:opacity-75 transition-opacity" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
