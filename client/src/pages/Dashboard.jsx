import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { CheckCircle, Award, Target, Share2, Star } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, setUser } = useContext(AuthContext);
  const [gamification, setGamification] = useState(null);
  const [referrals, setReferrals] = useState([]);
  
  const fetchDashboardData = async () => {
    try {
      const [gamRes, refRes] = await Promise.all([
        axios.get('/api/gamification/status'),
        axios.get('/api/referrals')
      ]);
      setGamification(gamRes.data);
      setReferrals(refRes.data);
      
      // Track dashboard view
      await axios.post('/api/event/track', { actionType: 'view_dashboard', metadata: { intent: user?.intent } });
    } catch (error) {
      console.error('Failed to load dashboard data');
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCompleteTask = async (taskId) => {
    try {
      const { data } = await axios.post('/api/gamification/complete-task', { taskId });
      toast.success(`Task completed! Earned ${data.xpEarned} XP`);
      
      // Update local state to reflect new XP and Level
      const { data: profileData } = await axios.get('/api/user/profile');
      setUser(profileData);
      
      await axios.post('/api/event/track', { actionType: 'action_completed', metadata: { taskId } });
      fetchDashboardData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to complete task');
    }
  };

  if (!gamification) return <div className="p-8 text-center text-gray-500">Loading Dashboard...</div>;

  const nextLevelXp = user?.level * 100;
  const progressPercent = Math.min(((user?.xp % 100) / 100) * 100, 100);

  return (
    <div className="flex-grow bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome & XP Overview */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome to your {user?.intent} Dashboard!</h1>
            <p className="text-gray-500 mt-2">Here's your daily summary and progress.</p>
          </div>
          <div className="mt-6 md:mt-0 flex items-center gap-6 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
            <div className="text-center">
              <div className="text-3xl font-black text-blue-600">{user?.level}</div>
              <div className="text-xs font-bold text-gray-500 uppercase">Level</div>
            </div>
            <div className="w-48">
              <div className="flex justify-between text-sm mb-1 font-medium text-gray-700">
                <span>XP: {user?.xp}</span>
                <span>Next Level: {nextLevelXp}</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2.5">
                <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Daily Tasks */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Target className="text-blue-600 h-6 w-6" /> Your Daily Tasks
            </h2>
            <div className="space-y-4">
               {gamification.tasks.length > 0 ? gamification.tasks.map(task => (
                  <div key={task._id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition">
                    <div>
                      <h4 className={`font-bold ${task.isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}`}>{task.title}</h4>
                      <p className="text-sm text-gray-500">{task.description}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center text-yellow-600 font-bold text-sm bg-yellow-50 px-3 py-1 rounded-full"><Star className="h-4 w-4 mr-1"/> {task.xpReward} XP</span>
                      {!task.isCompleted ? (
                        <button onClick={() => handleCompleteTask(task._id)} className="bg-blue-100 text-blue-700 hover:bg-blue-200 font-bold py-2 px-4 rounded-lg text-sm transition">
                          Complete
                        </button>
                      ) : (
                        <span className="text-green-600 flex items-center gap-1 font-bold text-sm"><CheckCircle className="h-5 w-5" /> Done</span>
                      )}
                    </div>
                  </div>
               )) : (
                 <div className="text-gray-500 text-center py-4 border border-dashed border-gray-300 rounded-xl bg-gray-50">
                   No tasks assigned to you right now. 
                 </div>
               )}
            </div>
          </div>

          {/* Referral Center */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Share2 className="text-purple-600 h-6 w-6" /> Referral Center
            </h2>
            <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 text-center mb-6">
              <p className="text-sm text-purple-800 mb-2 font-medium">Your Unique Referral Code</p>
              <div className="text-2xl font-black text-purple-900 tracking-widest">{user?.referralCode || 'N/A'}</div>
              <p className="text-xs text-purple-600 mt-2">Earn 50 XP for every friend who signs up!</p>
            </div>
            <h3 className="font-bold text-gray-900 mb-4">Your Referrals ({referrals.length})</h3>
            <div className="space-y-3">
              {referrals.length > 0 ? referrals.map(ref => (
                <div key={ref._id} className="flex justify-between items-center text-sm p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium">{ref.referredUser?.name}</span>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${ref.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {ref.status}
                  </span>
                </div>
              )) : (
                <p className="text-sm text-gray-500 text-center">You haven't referred anyone yet.</p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
