import { useState, Dispatch, SetStateAction, FormEvent } from 'react';
import { Mail, Lock, User, KeyRound, Sparkles, CheckCircle2, LogIn } from 'lucide-react';
import { AppState } from '../types';

interface LoginSignupViewProps {
  setAppState: Dispatch<SetStateAction<AppState>>;
}

export default function LoginSignupView({ setAppState }: LoginSignupViewProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  
  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  // Signup State
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirm, setSignupConfirm] = useState('');
  const [signupError, setSignupError] = useState('');
  
  const [successMessage, setSuccessMessage] = useState('');

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError('Both email and password are required.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(loginEmail)) {
      setLoginError('Please enter a valid email address.');
      return;
    }

    // Capture first name
    const defaultName = loginEmail.split('@')[0];
    const cleanName = defaultName.charAt(0).toUpperCase() + defaultName.slice(1);

    // Simulate successful student login
    setAppState(prev => ({
      ...prev,
      currentUser: {
        name: cleanName,
        email: loginEmail,
        role: 'student'
      },
      currentView: 'home'
    }));

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignupSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSignupError('');

    if (!signupName.trim() || !signupEmail.trim() || !signupPassword.trim() || !signupConfirm.trim()) {
      setSignupError('All fields are required.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(signupEmail)) {
      setSignupError('Please enter a valid email address.');
      return;
    }

    if (signupPassword.length < 6) {
      setSignupError('Password must be at least 6 characters long.');
      return;
    }

    if (signupPassword !== signupConfirm) {
      setSignupError('Passwords do not match.');
      return;
    }

    // Success Simulation
    setSuccessMessage('Account created successfully! Auto-authenticating...');
    setTimeout(() => {
      setAppState(prev => ({
        ...prev,
        currentUser: {
          name: signupName,
          email: signupEmail,
          role: 'student'
        },
        currentView: 'home'
      }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8">
      {/* Brand logo */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-google-blue uppercase tracking-widest bg-google-blue/10 px-3 py-1 rounded-full">STUDENT HUB</span>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 mt-2">GSA Student Portal</h1>
        <p className="text-xs text-gray-500 font-light">Sign in to track registrations, view ratings, and access participation credentials.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-xs">
        {/* Switch tab selector */}
        <div className="flex border-b border-gray-200 bg-gray-50">
          <button
            onClick={() => {
              setActiveTab('login');
              setLoginError('');
              setSignupError('');
            }}
            className={`w-1/2 py-3.5 text-center text-sm font-semibold transition-colors focus:outline-none ${
              activeTab === 'login'
                ? 'bg-white text-google-blue border-b-2 border-google-blue'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            Student Login
          </button>
          <button
            onClick={() => {
              setActiveTab('signup');
              setLoginError('');
              setSignupError('');
            }}
            className={`w-1/2 py-3.5 text-center text-sm font-semibold transition-colors focus:outline-none ${
              activeTab === 'signup'
                ? 'bg-white text-google-blue border-b-2 border-google-blue'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            Create Account
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {successMessage && (
            <div className="mb-6 p-4 bg-google-green/10 border border-google-green/20 rounded-2xl flex items-center space-x-2.5 text-google-green text-xs font-bold animate-pulse">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* LOGIN FORM */}
          {activeTab === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              {loginError && (
                <div className="p-3 bg-google-red/10 border border-google-red/20 text-google-red rounded-xl text-xs font-semibold">
                  {loginError}
                </div>
              )}

              {/* Email Address */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-500 uppercase">Registered Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={e => setLoginEmail(e.target.value)}
                    placeholder="name@college.edu"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-bold text-gray-500 uppercase">Secret Password</label>
                  <button
                    type="button"
                    onClick={() => alert('For presentation demo, enter any valid email structure and click login.')}
                    className="text-[10px] text-google-blue hover:underline font-semibold"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                  />
                </div>
              </div>

              {/* Remember check */}
              <label className="flex items-center space-x-2.5 cursor-pointer">
                <input type="checkbox" className="accent-google-blue rounded" />
                <span className="text-xs text-gray-500">Remember my session on this device</span>
              </label>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full bg-google-blue hover:bg-google-blue-hover text-white py-3 rounded-xl font-bold text-sm shadow-xs transition-all flex items-center justify-center space-x-1.5"
              >
                <LogIn className="w-4.5 h-4.5" />
                <span>Verify & Sign In</span>
              </button>
            </form>
          )}

          {/* SIGNUP FORM */}
          {activeTab === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-5">
              {signupError && (
                <div className="p-3 bg-google-red/10 border border-google-red/20 text-google-red rounded-xl text-xs font-semibold">
                  {signupError}
                </div>
              )}

              {/* Full Name */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-500 uppercase">Your Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={signupName}
                    onChange={e => setSignupName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-500 uppercase">College Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    value={signupEmail}
                    onChange={e => setSignupEmail(e.target.value)}
                    placeholder="name@college.edu"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-500 uppercase">Choose Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="password"
                    value={signupPassword}
                    onChange={e => setSignupPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-gray-500 uppercase">Confirm Password</label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="password"
                    value={signupConfirm}
                    onChange={e => setSignupConfirm(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
                  />
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full bg-google-blue hover:bg-google-blue-hover text-white py-3 rounded-xl font-bold text-sm shadow-xs transition-all flex items-center justify-center space-x-1.5"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Verify & Create Account</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
