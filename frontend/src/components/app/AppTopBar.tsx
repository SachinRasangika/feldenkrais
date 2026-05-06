import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  LogOutIcon,
  UserIcon,
  SettingsIcon,
  ChevronDownIcon } from
'lucide-react';
export function AppTopBar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  const navLinks = [
  {
    label: 'Home',
    path: '/app'
  },
  {
    label: 'Learning',
    path: '/app/learning'
  }];

  return (
    <header className="sticky top-0 z-40 bg-offwhite/85 backdrop-blur-xl border-b border-slate/10">
      <div className="max-w-5xl mx-auto px-5 md:px-6 h-16 flex items-center justify-between">
        <Link to="/app" className="font-serif text-lg tracking-wide text-slate">
          Feldenkrais Institute
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 text-sm rounded-full transition-colors ${active ? 'text-slate bg-slate/5' : 'text-slate/60 hover:text-slate'}`}>
                
                {link.label}
              </Link>);

          })}
        </nav>

        <div className="relative" ref={ref}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full hover:bg-slate/5 transition-colors"
            aria-label="Account menu">
            
            <div className="w-8 h-8 rounded-full bg-sage/20 text-sage flex items-center justify-center text-sm font-medium">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <span className="hidden sm:block text-sm text-slate font-medium">
              {user?.name?.split(' ')[0]}
            </span>
            <ChevronDownIcon size={14} className="text-slate/50" />
          </button>

          <AnimatePresence>
            {open &&
            <motion.div
              initial={{
                opacity: 0,
                y: -8,
                scale: 0.97
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1
              }}
              exit={{
                opacity: 0,
                y: -8,
                scale: 0.97
              }}
              transition={{
                duration: 0.2,
                ease: 'easeOut'
              }}
              className="absolute right-0 top-12 w-56 bg-white border border-slate/10 rounded-2xl shadow-lg overflow-hidden">
              
                <div className="px-4 py-3 border-b border-slate/10">
                  <div className="text-sm font-medium text-slate truncate">
                    {user?.name}
                  </div>
                  <div className="text-xs text-slate/50 truncate">
                    {user?.email}
                  </div>
                </div>
                <Link
                to="/profile"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate hover:bg-slate/5 transition-colors">
                
                  <UserIcon size={14} className="text-slate/50" /> Movement
                  Profile
                </Link>
                <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate hover:bg-slate/5 transition-colors text-left">
                
                  <LogOutIcon size={14} className="text-slate/50" /> Sign out
                </button>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </div>
    </header>);

}