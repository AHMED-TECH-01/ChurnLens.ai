import React, { useState } from 'react';
import { Mail, Lock, User, Building, Shield, ChevronLeft } from 'lucide-react';

interface AuthPagesProps {
  initialMode: 'login' | 'signup' | 'forgot-password';
  onNavigate: (route: string) => void;
  onLoginSuccess: (user: any) => void;
}

export default function AuthPages({ initialMode, onNavigate, onLoginSuccess }: AuthPagesProps) {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot-password'>(initialMode);
  
  // Sign up fields
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  
  // Helpers
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (mode === 'signup') {
        if (!fullName || !company || !email || !password) {
          setError('Please fill in all details');
          setLoading(false);
          return;
        }
        if (!acceptTerms) {
          setError('Please accept our terms of service');
          setLoading(false);
          return;
        }

        // Real registration API mock trigger
        const response = await fetch('/api/settings/update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fullName, company, email, plan: 'Starter' })
        });
        const data = await response.json();
        if (data.success) {
          onLoginSuccess(data.user);
          // Redirect to onboarding welcome
          onNavigate('onboarding');
        } else {
          setError('Failed to create account. Please try again.');
        }

      } else if (mode === 'login') {
        if (!email || !password) {
          setError('Please enter your email and password');
          setLoading(false);
          return;
        }

        // Standard dynamic state login check
        const response = await fetch('/api/settings/update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, fullName: fullName || 'Alex Rivera' })
        });
        const data = await response.json();
        if (data.success) {
          onLoginSuccess(data.user);
          onNavigate('dashboard');
        } else {
          setError('Failed to verify session credentials');
        }

      } else if (mode === 'forgot-password') {
        if (!email) {
          setError('Please provide a valid email address');
          setLoading(false);
          return;
        }
        setSuccess('Reset link successfully dispatched to ' + email);
      }
    } catch (err: any) {
      setError(err?.message || 'A network error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleThirdPartyAuth = async (platform: 'google' | 'microsoft') => {
    setLoading(true);
    // Simulate real connected authorization redirect
    setTimeout(async () => {
      const response = await fetch('/api/session');
      const data = await response.json();
      if (data.user) {
        onLoginSuccess(data.user);
        onNavigate('dashboard');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="w-full max-w-md mx-auto py-12 px-4">
      <div className="glass-card rounded-xl p-10 border border-glass-border bg-black/40 backdrop-blur-3xl shadow-2xl relative">
        <h2 className="font-display-lg text-4xl text-center text-white mb-2">
          {mode === 'login' && 'Welcome Back'}
          {mode === 'signup' && 'Create Account'}
          {mode === 'forgot-password' && 'Reset Password'}
        </h2>
        <p className="text-xs text-on-surface-variant text-center mb-8">
          {mode === 'login' && 'Unlock predictive customer metrics and analytics.'}
          {mode === 'signup' && 'Instantly analyze cancellation logs and trends.'}
          {mode === 'forgot-password' && 'Enter your coordinates to receive a reset link.'}
        </p>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-xs text-red-400 font-mono rounded">
            ⚠ {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-3 bg-green-500/10 border border-green-500/20 text-xs text-green-400 font-mono rounded">
            ✓ {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {mode === 'signup' && (
            <>
              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-white/5 border border-glass-border rounded-lg text-white text-sm focus:outline-none focus:border-white transition-all placeholder-zinc-600"
                    placeholder="Alex Rivera"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2">Company Name</label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-white/5 border border-glass-border rounded-lg text-white text-sm focus:outline-none focus:border-white transition-all placeholder-zinc-600"
                    placeholder="Acme SaaS Corporation"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-glass-border rounded-lg text-white text-sm focus:outline-none focus:border-white transition-all placeholder-zinc-600"
                placeholder="alex@acme.com"
              />
            </div>
          </div>

          {mode !== 'forgot-password' && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Password</label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setMode('forgot-password')}
                    className="text-[10px] text-zinc-400 hover:text-white underline uppercase tracking-wider font-mono bg-transparent outline-none focus:outline-none"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white/5 border border-glass-border rounded-lg text-white text-sm focus:outline-none focus:border-white transition-all placeholder-zinc-600"
                  placeholder="••••••••"
                />
              </div>
            </div>
          )}

          {mode === 'signup' && (
            <div className="flex items-start gap-3 pt-2">
              <input
                type="checkbox"
                id="accept"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-1 h-4 w-4 bg-white/5 border border-glass-border rounded text-black focus:ring-0 cursor-pointer"
              />
              <label htmlFor="accept" className="text-xs text-on-surface-variant leading-relaxed select-none cursor-pointer">
                I accept the <span className="text-white underline">Terms & Conditions</span> and appreciate absolute GDPR compliance.
              </label>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 text-center text-sm font-label-md text-black bg-white rounded-lg hover:scale-[1.01] active:scale-95 transition-all outline-none"
          >
            {loading ? 'Please wait...' : (
              mode === 'login' ? 'Login' :
              mode === 'signup' ? 'Create Free Account' : 'Send Reset Link'
            )}
          </button>
        </form>

        {mode !== 'forgot-password' && (
          <>
            <div className="relative my-8 text-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-glass-border"></div></div>
              <span className="relative bg-[#0e0e0e] px-4 font-mono text-[9px] uppercase tracking-widest text-zinc-500">Or continue with</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => handleThirdPartyAuth('google')}
                className="py-3 border border-glass-border bg-white/5 hover:bg-white/10 active:scale-95 transition-all text-xs font-label-md text-white rounded-lg flex items-center justify-center gap-2"
              >
                Google
              </button>
              <button
                type="button"
                onClick={() => handleThirdPartyAuth('microsoft')}
                className="py-3 border border-glass-border bg-white/5 hover:bg-white/10 active:scale-95 transition-all text-xs font-label-md text-white rounded-lg flex items-center justify-center gap-2"
              >
                Microsoft
              </button>
            </div>
          </>
        )}

        <div className="mt-8 pt-6 border-t border-glass-border text-center text-xs text-on-surface-variant">
          {mode === 'login' && (
            <p>
              Don't have an account?{' '}
              <button onClick={() => setMode('signup')} className="text-white hover:underline font-medium bg-transparent outline-none">
                Create Account
              </button>
            </p>
          )}
          {mode === 'signup' && (
            <p>
              Already have an account?{' '}
              <button onClick={() => setMode('login')} className="text-white hover:underline font-medium bg-transparent outline-none">
                Login
              </button>
            </p>
          )}
          {mode === 'forgot-password' && (
            <button onClick={() => setMode('login')} className="text-white hover:underline font-medium flex items-center gap-1 mx-auto bg-transparent outline-none">
              <ChevronLeft className="w-3.5 h-3.5" />
              Back to Login
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
