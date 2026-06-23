'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';

// Map Firebase error codes to friendly messages
const ERROR_MESSAGES = {
  'auth/user-not-found':      'No account found with this email.',
  'auth/wrong-password':      'Incorrect password. Please try again.',
  'auth/invalid-email':       'Please enter a valid email address.',
  'auth/email-already-in-use':'An account with this email already exists.',
  'auth/weak-password':       'Password must be at least 6 characters.',
  'auth/invalid-credential':  'Invalid email or password.',
  'auth/too-many-requests':   'Too many attempts. Please wait a moment.',
};

export default function LoginPage() {
  const [isLogin,       setIsLogin]       = useState(true);
  const [email,         setEmail]         = useState('');
  const [password,      setPassword]      = useState('');
  const [showPassword,  setShowPassword]  = useState(false);
  const [loading,       setLoading]       = useState(false);
  const [error,         setError]         = useState('');

  const { login, register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(email, password);
      }
      // On success → go to dashboard
      router.push('/dashboard');
    } catch (err) {
      setError(ERROR_MESSAGES[err.code] || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setEmail('');
    setPassword('');
  };

  return (
    <div className="min-h-screen bg-[#0A0F1E] flex items-center justify-center p-4 relative overflow-hidden">

      {/* ── Background Decorations ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Gold glow top-right */}
        <div className="absolute -top-48 -right-48 w-96 h-96 rounded-full bg-yellow-500/8 blur-3xl" />
        {/* Blue glow bottom-left */}
        <div className="absolute -bottom-48 -left-48 w-96 h-96 rounded-full bg-blue-600/8 blur-3xl" />
        {/* Center subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-yellow-500/3 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* ── Login Card ── */}
      <div className="w-full max-w-md relative z-10">

        {/* Logo & App Name */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-xl shadow-yellow-500/25 mb-5">
            <GraduationCap size={32} className="text-[#0A0F1E]" strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-1.5">Banking Exam Prep</h1>
          <p className="text-gray-500 text-sm">Your personal exam preparation portal 🏦</p>
        </div>

        {/* Card */}
        <div className="bg-[#0D1427] border border-white/8 rounded-2xl p-8 shadow-2xl shadow-black/50">

          {/* Sign In / Create Account Toggle */}
          <div className="flex bg-[#0A0F1E] rounded-xl p-1 mb-7 border border-white/5">
            <button
              id="login-tab-signin"
              type="button"
              onClick={() => { setIsLogin(true); setError(''); }}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                isLogin
                  ? 'bg-yellow-500 text-[#0A0F1E] shadow-md'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              Sign In
            </button>
            <button
              id="login-tab-register"
              type="button"
              onClick={() => { setIsLogin(false); setError(''); }}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                !isLogin
                  ? 'bg-yellow-500 text-[#0A0F1E] shadow-md'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Form */}
          <form id="login-form" onSubmit={handleSubmit} className="space-y-5">

            {/* Email field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="input-field pl-10"
                />
              </div>
            </div>

            {/* Password field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isLogin ? 'Enter your password' : 'Min. 6 characters'}
                  required
                  minLength={6}
                  className="input-field pl-10 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-300 transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-start gap-2.5 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                <AlertCircle size={15} className="text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-400 text-sm leading-relaxed">{error}</p>
              </div>
            )}

            {/* Submit button */}
            <button
              id="login-submit-btn"
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#0A0F1E]/30 border-t-[#0A0F1E] rounded-full animate-spin" />
                  <span>Please wait…</span>
                </>
              ) : (
                <>
                  <span>{isLogin ? 'Sign In to Portal' : 'Create My Account'}</span>
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#0D1427] px-3 text-gray-600 text-xs">
                {isLogin ? 'New here?' : 'Already have an account?'}
              </span>
            </div>
          </div>

          {/* Switch mode link */}
          <p className="text-center text-sm text-gray-500">
            <button
              id="login-switch-mode"
              type="button"
              onClick={switchMode}
              className="text-yellow-500 hover:text-yellow-400 font-semibold transition-colors"
            >
              {isLogin ? 'Create a free account →' : '← Sign in instead'}
            </button>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-700 text-xs mt-6">
          Banking Exam Prep Portal • Phase 1 • Free Forever
        </p>
      </div>
    </div>
  );
}
