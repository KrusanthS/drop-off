import React, { useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../../firebase';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import './Login.css';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const idToken = await user.getIdToken();

      // Send token to backend
      const response = await axios.post('http://localhost:5000/api/auth/firebase-login', {}, {
        headers: {
          Authorization: `Bearer ${idToken}`
        },
        withCredentials: true
      });

      if (response.data) {
        localStorage.setItem('userInfo', JSON.stringify(response.data));
        toast.success(`Welcome back, ${response.data.name}!`);
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Google Login Error:', error);
      toast.error('Google Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Welcome to AI User Journey</h1>
          <p>Optimize your user experience with AI-driven insights.</p>
        </div>
        
        <div className="login-body">
          <button 
            className="google-btn" 
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            {loading ? (
              <span className="loader"></span>
            ) : (
              <>
                <img 
                  src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/0/google.svg" 
                  alt="Google icon" 
                />
                Sign in with Google
              </>
            )}
          </button>
          
          <div className="divider">
            <span>OR</span>
          </div>

          <form className="login-form">
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" disabled />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Enter your password" disabled />
            </div>
            <button className="submit-btn" disabled>Sign In</button>
          </form>
        </div>

        <div className="login-footer">
          <p>Don't have an account? <Link to="/register">Sign Up</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
