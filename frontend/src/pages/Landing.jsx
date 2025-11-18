import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Decorative blur elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

      <div className="text-center relative z-10 px-6 slide-up">
        <h1 className="text-6xl font-bold text-gray-800 mb-4 tracking-tight">Welcome</h1>
        <p className="text-lg text-gray-600 mb-12 max-w-lg mx-auto leading-relaxed font-light">
          A clean, minimal auth experience. <span className="text-indigo-600 font-medium">Get started in seconds.</span>
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <Link 
            to="/login" 
            className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            Login
          </Link>
          <Link 
            to="/signup" 
            className="px-8 py-4 bg-white/80 backdrop-blur-sm text-indigo-600 border-2 border-indigo-200 rounded-2xl font-semibold hover:bg-white hover:border-indigo-400 shadow-sm hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
          >
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
