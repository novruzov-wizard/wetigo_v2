import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function Category() {
  const { categoryName } = useParams();
  const displayName = categoryName
    ?.split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <div className="flex flex-col h-screen bg-white pb-24">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-100">
        <Link to="/" className="inline-flex items-center text-gray-600 mb-4">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">{displayName}</h1>
      </div>

      {/* Placeholder Content */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-5xl mb-4">📍</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            {displayName}
          </h2>
          <p className="text-gray-500 mb-6">
            Browse all {displayName} in your area
          </p>
          <p className="text-xs text-gray-400">
            Ask me to fill in this page if you'd like more details
          </p>
        </div>
      </div>
    </div>
  );
}
