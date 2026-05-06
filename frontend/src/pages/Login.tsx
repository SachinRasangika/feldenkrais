import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/layout/PageTransition';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { MailIcon, LockIcon, AlertCircleIcon, ShieldIcon } from 'lucide-react';
export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    const role = login(email);
    setLoading(false);
    navigate(role === 'admin' ? '/admin' : '/app');
  };
  return (
    <PageTransition>
      <div className="min-h-screen pt-32 pb-24 px-6 flex items-center">
        <div className="max-w-md mx-auto w-full">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              ease: 'easeOut'
            }}>
            
            <h1 className="text-4xl font-serif text-slate mb-3 text-center">
              Welcome back
            </h1>
            <p className="text-slate/60 font-light text-center mb-12">
              Sign in to continue your practice.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate/70 mb-2">
                  Email
                </label>
                <div className="relative">
                  <MailIcon
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate/40" />
                  
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-12 pr-4 py-3 border border-slate/20 rounded-sm focus:ring-2 focus:ring-sage focus:outline-none focus:border-sage"
                    autoComplete="email" />
                  
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate/70 mb-2">
                  Password
                </label>
                <div className="relative">
                  <LockIcon
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate/40" />
                  
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-12 pr-4 py-3 border border-slate/20 rounded-sm focus:ring-2 focus:ring-sage focus:outline-none focus:border-sage"
                    autoComplete="current-password" />
                  
                </div>
              </div>

              {error &&
              <motion.div
                initial={{
                  opacity: 0,
                  height: 0
                }}
                animate={{
                  opacity: 1,
                  height: 'auto'
                }}
                className="flex items-start gap-2 text-sm text-red-700 bg-red-50 border border-red-100 p-3 rounded-sm">
                
                  <AlertCircleIcon size={16} className="flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </motion.div>
              }

              <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Signing in...' : 'Sign in'}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate/10 space-y-3">
              <div className="bg-slate/[0.02] border border-slate/10 rounded-lg p-4 text-xs text-slate/65 leading-relaxed">
                <p className="font-medium text-slate mb-2">Demo access</p>
                <p>
                  Use any email + password (6+ chars). Emails containing{' '}
                  <span className="font-mono text-slate">"admin"</span> sign in
                  as{' '}
                  <span className="inline-flex items-center gap-1 text-slate font-medium">
                    <ShieldIcon size={11} /> admin
                  </span>{' '}
                  and route to the admin console.
                </p>
              </div>
              <p className="text-center text-sm text-slate/60 font-light">
                New here?{' '}
                <Link
                  to="/profile"
                  className="text-sage hover:text-sage-light font-medium">
                  
                  Start with the Movement Profile →
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>);

}