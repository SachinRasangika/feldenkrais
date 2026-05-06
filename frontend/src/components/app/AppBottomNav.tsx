import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HomeIcon, GraduationCapIcon, UserIcon } from 'lucide-react';
export function AppBottomNav() {
  const location = useLocation();
  const items = [
  {
    path: '/app',
    icon: HomeIcon,
    label: 'Home',
    match: (p: string) => p === '/app'
  },
  {
    path: '/app/learning',
    icon: GraduationCapIcon,
    label: 'Learning',
    match: (p: string) => p.startsWith('/app/learning')
  },
  {
    path: '/profile',
    icon: UserIcon,
    label: 'Profile',
    match: (p: string) => p === '/profile'
  }];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-offwhite/95 backdrop-blur-lg border-t border-slate/10"
      aria-label="Primary">
      
      <div className="flex items-center justify-around h-16 px-2">
        {items.map((item) => {
          const active = item.match(location.pathname);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors ${active ? 'text-sage' : 'text-slate/50'}`}>
              
              <item.icon size={20} strokeWidth={active ? 2 : 1.5} />
              <span
                className={`text-[10px] tracking-wide uppercase ${active ? 'font-medium' : 'font-light'}`}>
                
                {item.label}
              </span>
            </Link>);

        })}
      </div>
    </nav>);

}