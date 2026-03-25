import { Link } from 'react-router-dom';
import { ArrowRight, BarChart2, Target, Zap } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex-grow flex flex-col justify-center items-center bg-gradient-to-br from-blue-50 to-indigo-50 text-center px-4 py-20">
      <div className="max-w-3xl">
        <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
          Optimize Your User Journey with <span className="text-blue-600">AI Insights</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          Track drop-offs, personalize onboarding, and instantly boost retention with our intelligent engagement platform.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/register" className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg hover:shadow-xl">
            Start Free Trial <ArrowRight className="h-5 w-5" />
          </Link>
          <Link to="/login" className="flex items-center justify-center bg-white text-gray-800 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 border border-gray-200 transition shadow-sm">
            View Live Demo
          </Link>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mt-24">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-left">
          <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <BarChart2 className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Drop-off Detection</h3>
          <p className="text-gray-600">Identify exactly where users abandon your funnel and get AI reasons why.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-left">
          <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <Target className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Onboarding</h3>
          <p className="text-gray-600">Ask user intents and route them to personalized dashboard experiences.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-left">
          <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <Zap className="h-6 w-6 text-orange-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Gamification System</h3>
          <p className="text-gray-600">Keep users engaged with XP points, levels, tasks, and referral tracking.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
