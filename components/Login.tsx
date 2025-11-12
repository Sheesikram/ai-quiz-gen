import React, { useState } from 'react';
import { User } from '../types';
import { UserIcon, LockClosedIcon, AlertIcon } from './icons';

interface LoginProps {
  onLogin: (user: User) => void;
}

const MOCK_USERS: Record<string, { password: string; role: 'teacher' | 'student' }> = {
  "teacher@example.com": { password: "password", role: "teacher" },
  "student@example.com": { password: "password", role: "student" },
};

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const user = MOCK_USERS[email.toLowerCase()];

    if (user && user.password === password) {
      onLogin({ email: email.toLowerCase(), role: user.role });
    } else {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
        <p className="text-gray-500">Please sign in to continue</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <UserIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="teacher@example.com"
                    required
                    className="block w-full rounded-md border-gray-300 pl-10 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
                />
            </div>
        </div>
        <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
                 <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <LockClosedIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="password"
                    required
                    className="block w-full rounded-md border-gray-300 pl-10 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm"
                />
            </div>
        </div>
        
        {error && (
            <div className="bg-red-50 border-l-4 border-red-400 p-3 flex items-center">
                 <AlertIcon className="h-5 w-5 text-red-500 mr-2"/>
                <p className="text-sm text-red-700">{error}</p>
            </div>
        )}

        <div>
            <button
            type="submit"
            className="w-full inline-flex items-center justify-center px-4 py-2.5 font-semibold text-white bg-cyan-600 rounded-lg shadow-sm hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 transition-all duration-300"
            >
            Sign In
            </button>
        </div>

        <div className="text-xs text-gray-400 text-center pt-4">
            <p className="font-semibold">Demo Credentials:</p>
            <p>Teacher: teacher@example.com / password</p>
            <p>Student: student@example.com / password</p>
        </div>

      </form>
    </div>
  );
};

export default Login;
