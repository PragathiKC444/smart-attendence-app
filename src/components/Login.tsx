/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../lib/db';
import { LogIn, User, ShieldCheck } from 'lucide-react';

export default function Login() {
  const [rollNumber, setRollNumber] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = db.login(rollNumber);
    if (user) {
      localStorage.setItem('current_user', JSON.stringify(user));
      navigate('/dashboard');
    } else {
      setError('Invalid Roll Number. Try S001 (Student) or T001 (Teacher)');
    }
  };

  return (
    <div className="min-h-screen bg-bg-main flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-card-bg rounded-2xl shadow-sleek p-8 border border-border-main">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/20">
            <ShieldCheck className="text-white w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-text-main">SmartAttendance</h1>
          <p className="text-text-sub mt-2">Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-text-main mb-2">
              Roll Number / ID
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-text-sub" />
              </div>
              <input
                type="text"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-border-main rounded-xl leading-5 bg-white placeholder-text-sub/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary sm:text-sm transition-all"
                placeholder="e.g. S001 or T001"
                required
              />
            </div>
          </div>

          {error && (
            <p className="text-danger-main text-sm bg-danger-main/10 p-3 rounded-lg border border-danger-main/20">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all active:scale-95"
          >
            <LogIn className="w-5 h-5 mr-2" />
            Sign In
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-border-main text-center">
          <p className="text-xs text-text-sub uppercase tracking-widest font-semibold">
            Demo Credentials
          </p>
          <div className="mt-2 flex justify-center gap-4 text-sm text-text-main">
            <span>Teacher: <code className="bg-bg-main px-1 rounded">T001</code></span>
            <span>Student: <code className="bg-bg-main px-1 rounded">S001</code></span>
          </div>
        </div>
      </div>
    </div>
  );
}
