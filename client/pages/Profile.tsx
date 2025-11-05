import { LogOut, Edit2, Phone, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/start");
  };

  return (
    <div className="flex flex-col h-screen bg-white pb-24">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
      </div>

      {/* Profile Content */}
      <div className="flex-1 overflow-y-auto">
        {user ? (
          <div>
            {/* User Info Section */}
            <div className="px-4 py-8 border-b border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-20 h-20 rounded-full"
                />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {user.name}
                  </h2>
                  <p className="text-gray-500 text-sm">{user.email}</p>
                </div>
              </div>
              <Link
                to="#"
                className="inline-flex items-center gap-2 text-blue-500 font-semibold text-sm hover:text-blue-600"
              >
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </Link>
            </div>

            {/* Account Info Section */}
            <div className="px-4 py-6 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Account Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="text-gray-900">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="text-gray-900">Not set</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Preferences Section */}
            <div className="px-4 py-6 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Preferences
              </h3>
              <div className="space-y-3">
                <Link
                  to="/rating"
                  className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors"
                >
                  Rate the App
                </Link>
                <a
                  href="#"
                  className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors"
                >
                  Help & Support
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors"
                >
                  Privacy Policy
                </a>
              </div>
            </div>

            {/* Logout Button */}
            <div className="px-4 py-6">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-3 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="text-5xl mb-4">👤</div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Not Logged In
              </h2>
              <p className="text-gray-500 mb-6">Sign in to view your profile</p>
              <Link
                to="/login"
                className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-full transition-colors"
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
