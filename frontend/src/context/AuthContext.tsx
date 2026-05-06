import React, { useEffect, useState, createContext, useContext } from 'react';
type Role = 'student' | 'admin';
interface MovementProfile {
  bodyAreas: string[];
  experience: string;
  goal: string;
  availability: string;
  recommendation: string;
}
interface LessonProgress {
  lessonId: string;
  completedAt: string;
  feedback?: 'positive' | 'neutral' | 'negative';
}
interface AccountDetails {
  bio?: string;
  location?: string;
  phone?: string;
  avatar?: string;
  joinedAt?: string;
}
interface User {
  name: string;
  email: string;
  role: Role;
  account?: AccountDetails;
  profile?: MovementProfile;
  subscribedPrograms: string[];
  completedPrograms: string[];
  progress: {
    sessionsCompleted: number;
    streak: number;
    lastSession?: string;
    savedItems: string[];
    lessons: LessonProgress[];
  };
}
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, name?: string) => Role;
  logout: () => void;
  updateProfile: (profile: MovementProfile) => void;
  updateAccount: (details: {name?: string;account?: AccountDetails;}) => void;
  completeLesson: (
  lessonId: string,
  lessonTitle: string,
  feedback?: 'positive' | 'neutral' | 'negative')
  => void;
  toggleSaved: (itemId: string) => void;
  isLessonComplete: (lessonId: string) => boolean;
  getLessonFeedback: (
  lessonId: string)
  => 'positive' | 'neutral' | 'negative' | undefined;
  subscribeProgram: (programId: string) => void;
  unsubscribeProgram: (programId: string) => void;
  isSubscribed: (programId: string) => boolean;
  markProgramComplete: (programId: string) => void;
  isProgramComplete: (programId: string) => boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
const STORAGE_KEY = 'mi_user';
function migrate(u: any): User {
  if (!u.progress)
  u.progress = {
    sessionsCompleted: 0,
    streak: 0,
    savedItems: [],
    lessons: []
  };
  if (!u.progress.lessons) u.progress.lessons = [];
  if (!u.progress.savedItems) u.progress.savedItems = [];
  if (!u.role)
  u.role = u.email && u.email.includes('admin') ? 'admin' : 'student';
  if (!u.subscribedPrograms)
  u.subscribedPrograms = u.role === 'student' ? ['foundations'] : [];
  if (!u.completedPrograms) u.completedPrograms = [];
  if (!u.account)
  u.account = {
    joinedAt: new Date().toISOString()
  };
  return u;
}
function deriveRole(email: string): Role {
  return email.toLowerCase().includes('admin') ? 'admin' : 'student';
}
export function AuthProvider({ children }: {children: React.ReactNode;}) {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setUser(migrate(JSON.parse(stored)));
    } catch (e) {

      /* ignore */}
  }, []);
  const persist = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));else
    localStorage.removeItem(STORAGE_KEY);
  };
  const login = (email: string, name?: string): Role => {
    const role = deriveRole(email);
    const existing = user && user.email === email ? user : null;
    const derivedName =
    name ||
    (email.split('@')[0] || 'Friend').replace(/^./, (c) => c.toUpperCase());
    persist(
      existing || {
        name: derivedName,
        email,
        role,
        account: {
          joinedAt: new Date().toISOString()
        },
        subscribedPrograms: role === 'student' ? ['foundations'] : [],
        completedPrograms: [],
        progress: {
          sessionsCompleted: 0,
          streak: 0,
          savedItems: [],
          lessons: []
        }
      }
    );
    return role;
  };
  const logout = () => persist(null);
  const updateProfile = (profile: MovementProfile) => {
    if (!user) {
      persist({
        name: 'Friend',
        email: 'guest@local',
        role: 'student',
        account: {
          joinedAt: new Date().toISOString()
        },
        subscribedPrograms: ['foundations'],
        completedPrograms: [],
        profile,
        progress: {
          sessionsCompleted: 0,
          streak: 0,
          savedItems: [],
          lessons: []
        }
      });
      return;
    }
    persist({
      ...user,
      profile
    });
  };
  const updateAccount = (details: {
    name?: string;
    account?: AccountDetails;
  }) => {
    if (!user) return;
    persist({
      ...user,
      name: details.name ?? user.name,
      account: {
        ...user.account,
        ...details.account
      }
    });
  };
  const completeLesson = (
  lessonId: string,
  lessonTitle: string,
  feedback?: 'positive' | 'neutral' | 'negative') =>
  {
    if (!user) return;
    const existingIdx = user.progress.lessons.findIndex(
      (l) => l.lessonId === lessonId
    );
    const lessons = [...user.progress.lessons];
    let sessionsCompleted = user.progress.sessionsCompleted;
    let streak = user.progress.streak;
    if (existingIdx >= 0) {
      lessons[existingIdx] = {
        ...lessons[existingIdx],
        feedback: feedback || lessons[existingIdx].feedback
      };
    } else {
      lessons.push({
        lessonId,
        completedAt: new Date().toISOString(),
        feedback
      });
      sessionsCompleted += 1;
      streak += 1;
    }
    persist({
      ...user,
      progress: {
        ...user.progress,
        sessionsCompleted,
        streak,
        lastSession: lessonTitle,
        lessons
      }
    });
  };
  const toggleSaved = (itemId: string) => {
    if (!user) return;
    const saved = user.progress.savedItems.includes(itemId) ?
    user.progress.savedItems.filter((i) => i !== itemId) :
    [...user.progress.savedItems, itemId];
    persist({
      ...user,
      progress: {
        ...user.progress,
        savedItems: saved
      }
    });
  };
  const isLessonComplete = (lessonId: string) =>
  !!user?.progress.lessons.find((l) => l.lessonId === lessonId);
  const getLessonFeedback = (lessonId: string) =>
  user?.progress.lessons.find((l) => l.lessonId === lessonId)?.feedback;
  const subscribeProgram = (programId: string) => {
    if (!user) return;
    if (user.subscribedPrograms.includes(programId)) return;
    persist({
      ...user,
      subscribedPrograms: [...user.subscribedPrograms, programId]
    });
  };
  const unsubscribeProgram = (programId: string) => {
    if (!user) return;
    persist({
      ...user,
      subscribedPrograms: user.subscribedPrograms.filter(
        (p) => p !== programId
      )
    });
  };
  const isSubscribed = (programId: string) =>
  !!user?.subscribedPrograms.includes(programId);
  const markProgramComplete = (programId: string) => {
    if (!user) return;
    if (user.completedPrograms.includes(programId)) return;
    persist({
      ...user,
      completedPrograms: [...user.completedPrograms, programId]
    });
  };
  const isProgramComplete = (programId: string) =>
  !!user?.completedPrograms.includes(programId);
  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user && user.email !== 'guest@local',
        isAdmin: user?.role === 'admin',
        login,
        logout,
        updateProfile,
        updateAccount,
        completeLesson,
        toggleSaved,
        isLessonComplete,
        getLessonFeedback,
        subscribeProgram,
        unsubscribeProgram,
        isSubscribed,
        markProgramComplete,
        isProgramComplete
      }}>
      
      {children}
    </AuthContext.Provider>);

}
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
export type { MovementProfile, User, LessonProgress, Role, AccountDetails };