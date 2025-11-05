import { Link } from "react-router-dom";
import { MapPin, Sparkles } from "lucide-react";

export default function Start() {
  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
        <div className="mb-8">
          <div className="text-6xl mb-4">🌟</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Discover Amazing Places
          </h1>
          <p className="text-xl text-gray-600 max-w-sm">
            Find the best restaurants, cafés, salons, gyms, and spas near you
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 my-12 max-w-sm">
          <div className="flex flex-col items-center">
            <div className="text-4xl mb-2">🍽️</div>
            <p className="text-xs text-gray-600">Restaurants</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl mb-2">☕</div>
            <p className="text-xs text-gray-600">Cafés</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl mb-2">💅</div>
            <p className="text-xs text-gray-600">Beauty</p>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="px-4 pb-8 space-y-3">
        <Link
          to="/login"
          className="block w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-full text-center transition-colors"
        >
          Login
        </Link>
        <Link
          to="/login"
          className="block w-full bg-white hover:bg-gray-50 text-blue-500 font-semibold py-3 rounded-full text-center border-2 border-blue-500 transition-colors"
        >
          Create Account
        </Link>
      </div>
    </div>
  );
}
