import { Search, Home, MapPin, Heart, User, Star } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "@/context/FavoritesContext";

const categories = [
  {
    id: 1,
    name: "Restaurants",
    icon: "🍴",
    color: "bg-pink-100",
    href: "/category/restaurants",
  },
  {
    id: 2,
    name: "Cafés",
    icon: "☕",
    color: "bg-yellow-100",
    href: "/category/cafes",
  },
  {
    id: 3,
    name: "Nail Artists",
    icon: "💅",
    color: "bg-pink-100",
    href: "/category/nail-artists",
  },
  {
    id: 4,
    name: "Beauty Salons",
    icon: "✂️",
    color: "bg-purple-100",
    href: "/category/beauty-salons",
  },
  {
    id: 5,
    name: "Gyms",
    icon: "🏋️",
    color: "bg-blue-100",
    href: "/category/gyms",
  },
  {
    id: 6,
    name: "Spas",
    icon: "🌿",
    color: "bg-green-100",
    href: "/category/spas",
  },
];

const trendingPlaces = [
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
];

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Header with Greeting and Avatar */}
        <div className="px-4 pt-6 pb-4 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Good morning</h1>
            <p className="text-gray-500 text-lg mt-1">
              Discover amazing places
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex-shrink-0" />
        </div>

        {/* Search Bar */}
        <div className="px-4 py-4">
          <div className="flex items-center bg-gray-100 rounded-full px-4 py-3">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search restaurants, salons, cafés..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ml-3 flex-1 bg-transparent text-gray-700 placeholder-gray-400 outline-none text-sm"
            />
          </div>
        </div>

        {/* Categories Section */}
        <div className="px-4 py-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Categories</h2>
          <div className="grid grid-cols-3 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={category.href}
                className="flex flex-col items-center"
              >
                <div
                  className={`${category.color} w-24 h-24 rounded-3xl flex items-center justify-center text-4xl mb-2 hover:shadow-md transition-shadow`}
                >
                  {category.icon}
                </div>
                <p className="text-gray-900 font-semibold text-center text-sm leading-tight">
                  {category.name}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Trending Now Section */}
        <div className="px-4 py-6 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Trending Now</h2>
            <Link
              to="/trending"
              className="text-blue-500 font-semibold text-sm"
            >
              See all
            </Link>
          </div>
          <div className="space-y-3">
            {trendingPlaces.map((place) => (
              <div
                key={place.id}
                className="bg-white border border-gray-100 rounded-2xl p-3 flex gap-3 hover:shadow-md transition-shadow"
              >
                {/* Image */}
                <div className="flex-shrink-0">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-gray-900 truncate">
                    {place.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-1">
                    {place.category} • {place.cuisine}
                  </p>

                  {/* Rating and Badge */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < Math.floor(place.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="text-xs font-semibold text-gray-700 ml-0.5">
                        {place.rating}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${place.badge.color}`}
                    >
                      {place.badge.text}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100">
        <div className="flex items-center justify-around h-24 max-w-md mx-auto">
          <Link
            to="/"
            className="flex flex-col items-center justify-center py-2 text-blue-500"
          >
            <Home className="w-6 h-6" />
            <span className="text-xs font-medium mt-1">Home</span>
          </Link>
          <Link
            to="/search"
            className="flex flex-col items-center justify-center py-2 text-gray-400 hover:text-gray-600"
          >
            <Search className="w-6 h-6" />
            <span className="text-xs font-medium mt-1">Search</span>
          </Link>
          <Link
            to="/map"
            className="flex flex-col items-center justify-center py-2 text-gray-400 hover:text-gray-600"
          >
            <MapPin className="w-6 h-6" />
            <span className="text-xs font-medium mt-1">Map</span>
          </Link>
          <Link
            to="/favorites"
            className="flex flex-col items-center justify-center py-2 text-gray-400 hover:text-gray-600"
          >
            <Heart className="w-6 h-6" />
            <span className="text-xs font-medium mt-1">Favorites</span>
          </Link>
          <Link
            to="/profile"
            className="flex flex-col items-center justify-center py-2 text-gray-400 hover:text-gray-600"
          >
            <User className="w-6 h-6" />
            <span className="text-xs font-medium mt-1">Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
