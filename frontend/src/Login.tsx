import React, { useState } from 'react';
import { Lock, Mail, AlertCircle, LogIn, Shield, Cpu, FileText, CheckCircle } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:8001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userEmail', email);
        onLogin();
      } else {
        setError(data.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('Unable to connect to server. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d4f4f] via-[#006666] to-[#008080] flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        
        <div className="hidden lg:block text-white p-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Cpu className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">SequelString</h1>
                <p className="text-teal-200 text-sm">Enterprise AI Solutions</p>
              </div>
            </div>
          </div>

          <h2 className="text-4xl font-bold mb-6 leading-tight">
            Agentic AI Invoice<br />Orchestration Platform
          </h2>
          
          <p className="text-teal-100 text-lg mb-8 leading-relaxed">
            Multi-Agent System for Enterprise Accounts Payable Automation. 
            Powered by Machine Learning, Vector Search, and Bayesian Intelligence.
          </p>

          <div className="space-y-4">
            {[
              { icon: FileText, label: 'Multimodal Intake & PO Triage' },
              { icon: CheckCircle, label: 'Semantic 3-Way Matching' },
              { icon: Cpu, label: 'ML GL Auto-Coding (90%+ Accuracy)' },
              { icon: Shield, label: 'Duplicate & Fraud Detection' }
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3 backdrop-blur-sm">
                <feature.icon className="w-5 h-5 text-teal-200" />
                <span className="text-white font-medium">{feature.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-white/20">
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold">85%</div>
                <div className="text-teal-200 text-sm">STP Target</div>
              </div>
              <div>
                <div className="text-3xl font-bold">7</div>
                <div className="text-teal-200 text-sm">AI Agents</div>
              </div>
              <div>
                <div className="text-3xl font-bold">&lt;2m</div>
                <div className="text-teal-200 text-sm">Cycle Time</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-10">
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-teal-50 px-4 py-2 rounded-lg mb-4">
              <Cpu className="w-6 h-6 text-teal-600" />
              <span className="font-bold text-teal-800">SequelString</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Invoice Orchestration</h1>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-500">Sign in to access the AI Platform</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all text-gray-900"
                  placeholder="admin@sequelstring.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all text-gray-900"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-3 text-red-700">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-medium">{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-teal-500/25"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  Sign In
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-gray-400 text-sm">
              Secure enterprise platform by{' '}
              <span className="text-teal-600 font-semibold">SequelString Technologies</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
