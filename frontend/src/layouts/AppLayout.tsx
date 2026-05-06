import React, { useState } from 'react';
import {
  Outlet,
  NavLink,
  Navigate,
  useNavigate,
  Link,
  useLocation } from
'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  HomeIcon,
  GraduationCapIcon,
  UserIcon,
  BookmarkIcon,
  CalendarIcon,
  LogOutIcon,
  MenuIcon,
  BellIcon,
  SearchIcon,
  LayersIcon,
  SettingsIcon,
  AwardIcon,
  ActivityIcon } from
'lucide-react';
const mainNav = [
{
  path: '/app',
  icon: HomeIcon,
  label: 'Home',
  end: true
},
{
  path: '/app/programs',
  icon: LayersIcon,
  label: 'My Programs'
},
{
  path: '/app/learning',
  icon: GraduationCapIcon,
  label: 'Learning'
}];

const accountNav = [
{
  path: '/app/profile',
  icon: SettingsIcon,
  label: 'Account'
},
{
  path: '/profile',
  icon: ActivityIcon,
  label: 'Movement Profile'
}];

const browseNav = [
{
  path: '/seminars',
  icon: CalendarIcon,
  label: 'Events'
},
{
  path: '/resources',
  icon: BookmarkIcon,
  label: 'Resources'
}];

const titles: Record<string, string> = {
  '/app': 'Home',
  '/app/programs': 'My Programs',
  '/app/learning': 'Learning',
  '/app/profile': 'Account'
};
export function AppLayout() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (isAdmin) return <Navigate to="/admin" replace />;
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  const pageTitle = (() => {
    if (titles[location.pathname]) return titles[location.pathname];
    if (location.pathname.startsWith('/app/programs/')) return 'Program';
    if (location.pathname.startsWith('/app/lesson/')) return 'Lesson';
    if (location.pathname.startsWith('/app/certificate/')) return 'Certificate';
    return '';
  })();
  const renderSection = (label: string | null, items: typeof mainNav) =>
  <div className="mb-5">
      {label &&
    <div className="px-3 mb-2 text-[10px] uppercase tracking-widest text-slate/40 font-medium">
          {label}
        </div>
    }
      <div className="space-y-0.5">
        {items.map((item) =>
      <NavLink
        key={item.path}
        to={item.path}
        end={(item as any).end}
        onClick={() => setMobileOpen(false)}
        className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? 'bg-slate text-offwhite shadow-sm' : 'text-slate/70 hover:bg-slate/5 hover:text-slate'}`
        }>
        
            <item.icon size={15} />
            {item.label}
          </NavLink>
      )}
      </div>
    </div>;

  const Sidebar =
  <aside className="w-60 bg-white border-r border-slate/10 flex flex-col h-full">
      <div className="px-6 py-5 border-b border-slate/10">
        <Link to="/app" className="font-serif text-lg text-slate">
          Feldenkrais Institute
        </Link>
        <div className="text-[10px] uppercase tracking-widest text-sage mt-1">
          Student
        </div>
      </div>
      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        {renderSection(null, mainNav)}
        {renderSection('Account', accountNav)}
        {renderSection('Browse', browseNav)}
      </nav>
      <div className="border-t border-slate/10 p-3">
        <Link
        to="/app/profile"
        onClick={() => setMobileOpen(false)}
        className="px-3 py-2 mb-1 flex items-center gap-3 rounded-lg hover:bg-slate/5 transition-colors">
        
          <div className="w-8 h-8 rounded-full bg-sage/20 text-sage flex items-center justify-center text-sm font-medium flex-shrink-0">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-medium text-slate truncate">
              {user?.name}
            </div>
            <div className="text-xs text-slate/50 truncate">{user?.email}</div>
          </div>
        </Link>
        <button
        onClick={handleLogout}
        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate/70 hover:bg-slate/5 hover:text-slate transition-colors">
        
          <LogOutIcon size={15} /> Sign out
        </button>
      </div>
    </aside>;

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-slate font-sans flex">
      <div className="hidden lg:block flex-shrink-0">{Sidebar}</div>
      {mobileOpen &&
      <>
          <div
          className="lg:hidden fixed inset-0 bg-slate/40 z-40"
          onClick={() => setMobileOpen(false)} />
        
          <div className="lg:hidden fixed inset-y-0 left-0 z-50">{Sidebar}</div>
        </>
      }

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-[#FAFAF8]/85 backdrop-blur-xl border-b border-slate/10 h-14 flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 -ml-2 rounded hover:bg-slate/5">
              
              <MenuIcon size={20} />
            </button>
            <span className="font-medium text-slate text-sm">{pageTitle}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative hidden md:block">
              <SearchIcon
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate/40" />
              
              <input
                placeholder="Search lessons…"
                className="pl-9 pr-3 py-1.5 bg-white border border-slate/15 rounded-lg text-xs w-56 focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage" />
              
            </div>
            <button
              className="p-2 rounded-lg hover:bg-slate/5 text-slate/60"
              aria-label="Notifications">
              
              <BellIcon size={16} />
            </button>
          </div>
        </header>
        <main className="flex-1 p-5 md:p-8 lg:p-10 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>);

}