import { ArrowLeft, Star, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useFavorites } from "@/context/FavoritesContext";

interface Place {
  id: number;
  name: string;
  category: string;
  cuisine: string;
  rating: number;
  image: string;
  badge: {
    text: string;
    color: string;
  };
}

const featuredPlaces: Place[] = [
  {
    id: 1,
    name: "Bella Vista Restaurant",
    category: "Italian",
    cuisine: "Fine Dining",
    rating: 4.8,
    image: "https://picsum.photos/120/120?random=2",
    badge: {
      text: "Open",
      color: "bg-green-100 text-green-700",
    },
  },
  {
    id: 2,
    name: "Brew & Co.",
    category: "Coffee",
    cuisine: "Pastries",
    rating: 4.6,
    image: "https://picsum.photos/120/120?random=3",
    badge: {
      text: "Popular",
      color: "bg-yellow-100 text-yellow-700",
    },
  },
  {
    id: 3,
    name: "Luxe Nails Studio",
    category: "Nail Art",
    cuisine: "Manicure",
    rating: 4.9,
    image: "https://picsum.photos/120/120?random=4",
    badge: {
      text: "Luxury",
      color: "bg-purple-100 text-purple-700",
    },
  },
  {
    id: 4,
    name: "The Garden Café",
    category: "Café",
    cuisine: "Organic Food",
    rating: 4.7,
    image: "https://picsum.photos/120/120?random=5",
    badge: {
      text: "Trending",
      color: "bg-pink-100 text-pink-700",
    },
  },
  {
    id: 5,
    name: "FitZone Gym",
    category: "Fitness",
    cuisine: "Health & Wellness",
    rating: 4.5,
    image: "https://picsum.photos/120/120?random=6",
    badge: {
      text: "Open",
      color: "bg-blue-100 text-blue-700",
    },
  },
  {
    id: 6,
    name: "Serenity Spa",
    category: "Wellness",
    cuisine: "Spa Services",
    rating: 4.8,
    image: "https://picsum.photos/120/120?random=7",
    badge: {
      text: "Premium",
      color: "bg-green-100 text-green-700",
    },
  },
];

export default function Trending() {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <div className="flex flex-col h-screen bg-white pb-24">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-100">
        <Link to="/" className="inline-flex items-center text-gray-600 mb-4">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Trending Now</h1>
      </div>

      {/* Places List */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-4">
          {featuredPlaces.map((place) => (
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

              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(place.id)}
                className="flex-shrink-0 flex items-start justify-center pt-1"
              >
                <Heart
                  className={`w-6 h-6 transition-colors ${
                    isFavorite(place.id)
                      ? "fill-red-500 text-red-500"
                      : "text-gray-300 hover:text-red-500"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
