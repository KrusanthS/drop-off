import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { BookOpen, DollarSign, Compass } from 'lucide-react';

const Onboarding = () => {
  const [intent, setIntent] = useState('');
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleComplete = async () => {
    if (!intent) return toast.error('Please select an intent to continue');
    
    try {
      const { data } = await axios.put('/api/user/profile', { intent });
      setUser(data);
      await axios.post('/api/event/track', { actionType: 'onboarding_complete', metadata: { intent } });
      toast.success('Onboarding complete!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Failed to save preferences');
    }
  };

  return (
    <div className="flex-grow flex flex-col items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-3xl w-full text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Welcome, {user?.name}!</h2>
        <p className="text-xl text-gray-600 mb-12">What is your primary goal here today?</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <button 
            onClick={() => setIntent('Learn')}
            className={`p-6 rounded-2xl border-2 transition text-left flex flex-col items-center ${intent === 'Learn' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 bg-white hover:border-blue-300'}`}
          >
            <div className="bg-blue-100 p-4 rounded-full mb-4"><BookOpen className="h-8 w-8 text-blue-600" /></div>
            <h3 className="text-xl font-bold text-gray-900">Learn</h3>
            <p className="text-sm text-gray-500 text-center mt-2">I want to acquire new skills and knowledge.</p>
          </button>
          
          <button 
            onClick={() => setIntent('Earn')}
            className={`p-6 rounded-2xl border-2 transition text-left flex flex-col items-center ${intent === 'Earn' ? 'border-green-600 bg-green-50' : 'border-gray-200 bg-white hover:border-green-300'}`}
          >
            <div className="bg-green-100 p-4 rounded-full mb-4"><DollarSign className="h-8 w-8 text-green-600" /></div>
            <h3 className="text-xl font-bold text-gray-900">Earn</h3>
            <p className="text-sm text-gray-500 text-center mt-2">I want to monetize my skills and grow.</p>
          </button>

          <button 
            onClick={() => setIntent('Explore')}
            className={`p-6 rounded-2xl border-2 transition text-left flex flex-col items-center ${intent === 'Explore' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 bg-white hover:border-purple-300'}`}
          >
            <div className="bg-purple-100 p-4 rounded-full mb-4"><Compass className="h-8 w-8 text-purple-600" /></div>
            <h3 className="text-xl font-bold text-gray-900">Explore</h3>
            <p className="text-sm text-gray-500 text-center mt-2">I'm just looking around to see what's possible.</p>
          </button>
        </div>

        <button 
          onClick={handleComplete}
          className="bg-blue-600 text-white px-12 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg w-full md:w-auto disabled:opacity-50"
          disabled={!intent}
        >
          Continue to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
