import { useState, Dispatch, SetStateAction, FormEvent } from 'react';
import { Lock, UserCheck, ShieldAlert, KeyRound, BarChart3 } from 'lucide-react';
import { AppState } from '../types';

interface AdminLoginViewProps {
  setAppState: Dispatch<SetStateAction<AppState>>;
}

export default function AdminLoginView({ setAppState }: AdminLoginViewProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleAdminSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Both administrator username and password are required.');
      return;
    }

    // Standard presentation credentials
    if (username.toLowerCase() === 'admin' && password === 'admin') {
      // Authenticate
      setAppState(prev => ({
        ...prev,
        currentUser: {
          name: 'Lead GSA Administrator',
          email: 'gsa-lead-admin@google.com',
          role: 'admin'
        },
        currentView: 'dashboard'
      }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setError('Unauthorized access credentials. Check credentials and retry.');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8">
      {/* Brand Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-google-red uppercase tracking-widest bg-google-red/10 px-3 py-1 rounded-full">RESTRICTED HOST</span>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 mt-2">GSA Ambassador Terminal</h1>
        <p className="text-xs text-gray-500 font-light">Secure gateway. This portal is restricted to registered Student Ambassadors.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        {/* Warning indicator pill */}
        <div className="mb-6 p-4 bg-google-yellow/10 border border-google-yellow/20 text-gray-700 rounded-2xl flex items-start space-x-2.5">
          <ShieldAlert className="w-5 h-5 text-google-yellow shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-xs text-gray-900 block">Demonstration Credentials</span>
            <span className="text-xs text-gray-600 font-light block leading-normal">
              For testing and review, please authenticate using: <br />
              Username: <strong className="font-mono text-google-blue">admin</strong> <br />
              Password: <strong className="font-mono text-google-blue">admin</strong>
            </span>
          </div>
        </div>

        <form onSubmit={handleAdminSubmit} className="space-y-5">
          {error && (
            <div className="p-3 bg-google-red/10 border border-google-red/20 text-google-red rounded-xl text-xs font-semibold">
              {error}
            </div>
          )}

          {/* Username */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-gray-500 uppercase">Ambassador Username</label>
            <div className="relative">
              <UserCheck className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter admin ID"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-gray-500 uppercase">Control Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-google-blue rounded-xl text-sm focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-google-red hover:bg-red-600 text-white py-3 rounded-xl font-bold text-sm shadow-xs transition-all flex items-center justify-center space-x-1.5"
          >
            <KeyRound className="w-4.5 h-4.5 text-white" />
            <span>Verify & Log In to Terminal</span>
          </button>
        </form>
      </div>
    </div>
  );
}
