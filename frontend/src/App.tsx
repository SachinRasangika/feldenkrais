import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate } from
'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
// Marketing
import { Home } from './pages/Home';
import { Method } from './pages/Method';
import { Training } from './pages/Training';
import { Seminars } from './pages/Seminars';
import { SeminarDetail } from './pages/SeminarDetail';
import { Classes } from './pages/Classes';
import { Faculty } from './pages/Faculty';
import { Resources } from './pages/Resources';
import { MovementProfile } from './pages/MovementProfile';
import { Login } from './pages/Login';
// Student app
import { AppLayout } from './layouts/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Learning } from './pages/Learning';
import { Lesson } from './pages/Lesson';
import { MyPrograms } from './pages/MyPrograms';
import { ProgramDetail } from './pages/ProgramDetail';
import { AccountProfile } from './pages/AccountProfile';
import { Certificate } from './pages/Certificate';
// Admin
import { AdminLayout } from './layouts/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminPrograms } from './pages/admin/AdminPrograms';
import { AdminSessions } from './pages/admin/AdminSessions';
import { AdminEvents } from './pages/admin/AdminEvents';
import { AdminAnalytics } from './pages/admin/AdminAnalytics';
import { AdminSettings } from './pages/admin/AdminSettings';
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
function MarketingLayout({ children }: {children: React.ReactNode;}) {
  return (
    <div className="flex flex-col min-h-screen bg-offwhite text-slate font-sans selection:bg-sage selection:text-offwhite">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>);

}
function AppRoutes() {
  const location = useLocation();
  const path = location.pathname;
  if (path.startsWith('/app')) {
    return (
      <Routes location={location} key={location.pathname}>
        <Route element={<AppLayout />}>
          <Route path="/app" element={<Dashboard />} />
          <Route path="/app/learning" element={<Learning />} />
          <Route path="/app/programs" element={<MyPrograms />} />
          <Route path="/app/programs/:id" element={<ProgramDetail />} />
          <Route path="/app/lesson/:id" element={<Lesson />} />
          <Route path="/app/profile" element={<AccountProfile />} />
          <Route path="/app/certificate/:programId" element={<Certificate />} />
        </Route>
      </Routes>);

  }
  if (path.startsWith('/admin')) {
    return (
      <Routes location={location} key={location.pathname}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/programs" element={<AdminPrograms />} />
          <Route path="/admin/sessions" element={<AdminSessions />} />
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Route>
      </Routes>);

  }
  return (
    <MarketingLayout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/method" element={<Method />} />
          <Route path="/training" element={<Training />} />
          <Route path="/seminars" element={<Seminars />} />
          <Route path="/seminars/:id" element={<SeminarDetail />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/profile" element={<MovementProfile />} />
          <Route path="/login" element={<Login />} />

          <Route path="/dashboard" element={<Navigate to="/app" replace />} />
          <Route
            path="/learning"
            element={<Navigate to="/app/learning" replace />} />
          
          <Route path="/lesson/:id" element={<LegacyLessonRedirect />} />
        </Routes>
      </AnimatePresence>
    </MarketingLayout>);

}
function LegacyLessonRedirect() {
  const path = useLocation().pathname;
  const id = path.split('/').pop();
  return <Navigate to={`/app/lesson/${id}`} replace />;
}
function routerBasename(): string | undefined {
  const base = import.meta.env.BASE_URL;
  if (base === '/') return undefined;
  return base.endsWith('/') ? base.slice(0, -1) : base;
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename={routerBasename()}>
        <ScrollToTop />
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>);

}