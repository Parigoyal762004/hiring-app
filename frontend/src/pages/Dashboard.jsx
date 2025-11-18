import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMe } from '../api';

export default function Dashboard({ token, onLogout }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getMe(token);
        setUser(data);
        setTimeout(() => setShowWelcome(true), 300);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token]);

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-indigo-200 to-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-pink-200 to-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
        </div>
        <p className="text-lg text-gray-600 relative z-10 font-light">Loading your profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-indigo-200 to-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15"></div>
        </div>
        <div className="text-center relative z-10 slide-up">
          <p className="text-lg text-red-600 mb-6 font-light">{error}</p>
          <button 
            onClick={handleLogout} 
            className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-indigo-200 to-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-l from-pink-200 to-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15"></div>
      </div>

      <div className="w-full max-w-md relative z-10 slide-up">
        {/* Welcome message */}
        {showWelcome && (
          <div className="text-center mb-8 fade-in">
            <h1 className="text-5xl font-bold text-gray-800">
              Welcome back, {user?.name} ✨
            </h1>
          </div>
        )}

        {/* Glass-morphism card */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 border border-white/30 slide-up">
          <div className="space-y-6">
            {/* Role badge */}
            <div>
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full">
                <p className="text-sm text-indigo-700 font-semibold capitalize">
                  {user?.role} account
                </p>
              </div>
            </div>

            {/* User info cards */}
            <div className="space-y-3">
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100">
                <p className="text-xs text-gray-600 font-medium uppercase tracking-wide mb-1">Email Address</p>
                <p className="text-gray-800 font-semibold break-all">{user?.email}</p>
              </div>

              <div className="bg-gradient-to-br from-pink-50 to-indigo-50 rounded-2xl p-5 border border-pink-100">
                <p className="text-xs text-gray-600 font-medium uppercase tracking-wide mb-1">User ID</p>
                <p className="text-gray-800 font-semibold text-sm">{user?.id}</p>
              </div>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
            </div>

            {/* Logout button */}
            <button
              onClick={handleLogout}
              className="w-full px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
            >
              Sign out
            </button>
          </div>
        </div>

        {/* Footer text */}
        <p className="text-center text-sm text-gray-500 mt-6 font-light">
          Logged in securely with JWT • Enjoy your session
        </p>
      </div>
    </div>
  );
}
