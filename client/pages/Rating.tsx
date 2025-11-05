import { ArrowLeft, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Rating() {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Please select a rating");
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setRating(0);
      setReview("");
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-white pb-24">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-100">
        <Link
          to="/profile"
          className="inline-flex items-center text-gray-600 mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Rate the App</h1>
      </div>

      {/* Rating Form */}
      <div className="flex-1 overflow-y-auto px-4 py-8">
        {submitted ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Thank You!
            </h2>
            <p className="text-gray-600">
              Your feedback helps us improve the app
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-sm mx-auto">
            {/* Rating Section */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">
                How would you rate our app?
              </h2>
              <div className="flex justify-center gap-4 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-12 h-12 ${
                        star <= rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <p className="text-center text-gray-600">
                  {rating === 1 && "Poor"}
                  {rating === 2 && "Fair"}
                  {rating === 3 && "Good"}
                  {rating === 4 && "Very Good"}
                  {rating === 5 && "Excellent"}
                </p>
              )}
            </div>

            {/* Review Section */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-900 mb-2">
                Tell us more (optional)
              </label>
              <textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Share your feedback..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
                rows={4}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={rating === 0}
            >
              Submit Review
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
