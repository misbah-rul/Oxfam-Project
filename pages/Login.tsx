import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const Login = () => {
  const { loginAs } = useApp();
  const navigate = useNavigate();

  const handleMockLogin = (role: 'diaspora' | 'local' | 'admin') => {
    loginAs(role);
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-200 mt-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Sign in to BridgeBD</h2>
        
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input type="email" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-bd-green focus:border-bd-green outline-none" placeholder="you@example.com" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                <input type="password" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-bd-green focus:border-bd-green outline-none" placeholder="••••••••" />
            </div>
            <button className="w-full bg-bd-green text-white font-semibold py-2.5 rounded-lg hover:bg-bd-teal transition-colors">
                Sign In
            </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-xs text-center text-slate-500 mb-4 uppercase tracking-wide">Developer Shortcuts</p>
            <div className="grid grid-cols-3 gap-3">
                <button onClick={() => handleMockLogin('diaspora')} className="text-xs py-2 bg-indigo-50 text-indigo-700 rounded hover:bg-indigo-100 font-medium">
                    Diaspora
                </button>
                <button onClick={() => handleMockLogin('local')} className="text-xs py-2 bg-emerald-50 text-emerald-700 rounded hover:bg-emerald-100 font-medium">
                    Local Org
                </button>
                <button onClick={() => handleMockLogin('admin')} className="text-xs py-2 bg-slate-100 text-slate-700 rounded hover:bg-slate-200 font-medium">
                    Admin
                </button>
            </div>
        </div>
    </div>
  );
};