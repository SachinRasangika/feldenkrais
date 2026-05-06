import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MenuIcon,
  XIcon,
  UserIcon,
  ArrowRightIcon,
  XCircleIcon } from
'lucide-react';
import { useAuth } from '../../context/AuthContext';

/** Homepage uses full-bleed immersive hero — nav is light on transparent bar until scroll. */
function heroTopIsDark(pathname: string): boolean {
  return pathname === '/';
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const location = useLocation();
  const { isAuthenticated, isAdmin } = useAuth();
  useEffect(() => {
    const dismissed =
    typeof window !== 'undefined' &&
    localStorage.getItem('mi_announce_dismissed');
    if (dismissed === '1') setShowAnnouncement(false);
  }, []);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);
  const navLinks = [
  {
    name: 'The Method',
    path: '/method'
  },
  {
    name: 'Training',
    path: '/training'
  },
  {
    name: 'Seminars',
    path: '/seminars'
  },
  {
    name: 'Classes',
    path: '/classes'
  },
  {
    name: 'Faculty',
    path: '/faculty'
  },
  {
    name: 'Resources',
    path: '/resources'
  }];

  const dismissAnnouncement = () => {
    setShowAnnouncement(false);
    if (typeof window !== 'undefined')
    localStorage.setItem('mi_announce_dismissed', '1');
  };
  // Solid bar after scroll or mobile menu — readable over any section.
  const solid = isScrolled || mobileMenuOpen;
  const onDarkHero = heroTopIsDark(location.pathname);
  const wrapperBg = solid ?
  'bg-offwhite border-b border-slate/10 shadow-[0_1px_0_rgba(44,62,80,0.04)]' :
  'bg-transparent';
  const textColor =
  solid ? 'text-slate' : onDarkHero ? 'text-offwhite' : 'text-slate';
  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Announcement bar — part of the fixed wrapper so it never floats */}
      <AnimatePresence initial={false}>
        {showAnnouncement &&
        <motion.div
          initial={{
            height: 0,
            opacity: 0
          }}
          animate={{
            height: 'auto',
            opacity: 1
          }}
          exit={{
            height: 0,
            opacity: 0
          }}
          transition={{
            duration: 0.4,
            ease: 'easeOut'
          }}
          className="bg-slate text-offwhite overflow-hidden">
          
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-9 flex items-center justify-center gap-3 text-[11px] sm:text-xs uppercase tracking-[0.2em] font-medium relative">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inset-0 rounded-full bg-sage-light animate-ping opacity-60" />
                <span className="relative w-1.5 h-1.5 rounded-full bg-sage-light" />
              </span>
              <span className="hidden sm:inline">
                Now enrolling — 2026 Madrid cohort starts September
              </span>
              <span className="sm:hidden">2026 Cohort enrolling</span>
              <Link
              to="/training"
              className="inline-flex items-center text-sage-light hover:text-offwhite transition-colors">
              
                Apply <ArrowRightIcon size={11} className="ml-1" />
              </Link>
              <button
              onClick={dismissAnnouncement}
              aria-label="Dismiss"
              className="absolute right-3 sm:right-6 text-offwhite/50 hover:text-offwhite transition-colors">
              
                <XCircleIcon size={14} />
              </button>
            </div>
          </motion.div>
        }
      </AnimatePresence>

      {/* Header bar */}
      <header className={`transition-colors duration-300 ${wrapperBg}`}>
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-18 lg:h-20 flex items-center justify-between">
          <Link
            to="/"
            className={`flex items-center gap-2.5 z-50 relative ${mobileMenuOpen ? 'text-slate' : textColor} transition-colors duration-300`}>
            
            <span
              className={`w-2.5 h-2.5 rotate-45 ${solid || mobileMenuOpen ? 'bg-sage' : onDarkHero ? 'bg-sage-light' : 'bg-sage'}`} />
            
            <span className="font-serif text-xl sm:text-2xl tracking-tight">
              Feldenkrais Institute
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-[13px] font-medium tracking-wide hover:opacity-70 transition-opacity ${textColor} ${isActive ? 'opacity-100' : 'opacity-90'}`}>
                  
                  {link.name}
                  {isActive &&
                  <span
                    className={`absolute -bottom-1 left-0 right-0 h-px ${solid || !onDarkHero ? 'bg-sage' : 'bg-sage-light'}`} />

                  }
                </Link>);

            })}

            <span
              className={`w-px h-4 ${solid ? 'bg-slate/20' : onDarkHero ? 'bg-offwhite/25' : 'bg-slate/25'}`} />
            

            {isAuthenticated ?
            <Link
              to={isAdmin ? '/admin' : '/app'}
              className={`flex items-center gap-2 text-[13px] font-medium px-4 py-2 rounded-full transition-all ${solid ? 'bg-slate text-offwhite hover:bg-slate/90' : onDarkHero ? 'bg-offwhite text-slate hover:bg-sage hover:text-offwhite' : 'bg-slate text-offwhite hover:bg-slate/90'}`}>
              
                <UserIcon size={13} />
                {isAdmin ? 'Admin' : 'Open app'}
              </Link> :

            <Link
              to="/login"
              className={`text-[13px] font-medium px-4 py-2 rounded-full transition-all border ${solid ? 'border-slate/25 text-slate hover:bg-slate hover:text-offwhite hover:border-slate' : onDarkHero ? 'border-offwhite/35 text-offwhite hover:bg-offwhite hover:text-slate' : 'border-slate/30 text-slate hover:bg-slate hover:text-offwhite hover:border-slate'}`}>
              
                Sign in
              </Link>
            }
          </nav>

          <button
            className={`lg:hidden z-50 relative p-2 -mr-2 ${mobileMenuOpen ? 'text-slate' : textColor} transition-colors duration-300`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu">
            
            {mobileMenuOpen ? <XIcon size={26} /> : <MenuIcon size={26} />}
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileMenuOpen &&
          <motion.div
            initial={{
              opacity: 0,
              y: -10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -10
            }}
            transition={{
              duration: 0.3,
              ease: 'easeOut'
            }}
            className="lg:hidden fixed inset-0 top-0 bg-offwhite z-40 pt-24 pb-12 px-6 overflow-y-auto">
            
              <nav className="flex flex-col">
                {navLinks.map((link, i) =>
              <motion.div
                key={link.path}
                initial={{
                  opacity: 0,
                  y: 10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.05 + 0.1,
                  ease: 'easeOut'
                }}>
                
                    <Link
                  to={link.path}
                  className="block text-3xl sm:text-4xl font-serif text-slate hover:text-sage transition-colors py-4 border-b border-slate/10">
                  
                      {link.name}
                    </Link>
                  </motion.div>
              )}
              </nav>
              <div className="mt-10 flex flex-col gap-3">
                {isAuthenticated ?
              <Link
                to={isAdmin ? '/admin' : '/app'}
                className="text-base font-medium text-offwhite bg-slate py-4 rounded-full text-center">
                
                    {isAdmin ? 'Admin Console' : 'Open app'}
                  </Link> :

              <>
                    <Link
                  to="/login"
                  className="text-base font-medium text-slate border border-slate/20 py-4 rounded-full text-center">
                  
                      Sign in
                    </Link>
                    <Link
                  to="/profile"
                  className="text-base font-medium text-offwhite bg-sage py-4 rounded-full text-center">
                  
                      Find your starting point
                    </Link>
                  </>
              }
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </header>
    </div>);

}