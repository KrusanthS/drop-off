import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || '');
  const [intent, setIntent] = useState(user?.intent || '');
  const [password, setPassword] = useState('');

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put('/api/user/profile', { name, intent, password });
      setUser(data);
      toast.success('Profile updated successfully');
      setPassword('');
      
      await axios.post('/api/event/track', { actionType: 'profile_updated' });
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  return (
    <div className="flex-grow bg-gray-50 py-12 px-4 flex justify-center text-left">
      <div className="max-w-xl w-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Profile Settings</h2>
        <form onSubmit={handleUpdate} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input type="email" disabled value={user?.email || ''} className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Primary Intent</label>
            <select value={intent} onChange={(e) => setIntent(e.target.value)} className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-blue-500 focus:border-blue-500">
              <option value="Learn">Learn</option>
              <option value="Earn">Earn</option>
              <option value="Explore">Explore</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">New Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-blue-500 focus:border-blue-500" placeholder="Leave blank to keep current" />
          </div>
          <button type="submit" className="w-full py-4 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
