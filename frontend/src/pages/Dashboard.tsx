import React, { useMemo, useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { seminars } from '../data/mockData';
import {
  lessons,
  modules,
  programs,
  explainRecommendation } from
'../data/lessons';
import {
  FlameIcon,
  PlayIcon,
  SparklesIcon,
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  LockIcon,
  ClockIcon,
  TrendingUpIcon,
  ThumbsUpIcon,
  TargetIcon,
  BookOpenIcon,
  MapPinIcon } from
'lucide-react';
const TENSION_AREAS = [
{
  id: 'neck',
  label: 'Neck'
},
{
  id: 'back',
  label: 'Lower back'
},
{
  id: 'hips',
  label: 'Hips'
},
{
  id: 'shoulders',
  label: 'Shoulders'
},
{
  id: 'whole',
  label: 'Whole body'
}];

const GOAL_LABEL: Record<string, string> = {
  relief: 'Reduce tension',
  awareness: 'Build awareness',
  performance: 'Move better',
  teach: 'Teach others'
};
export function Dashboard() {
  const { user, isAuthenticated, isLessonComplete } = useAuth();
  const [tensionFocus, setTensionFocus] = useState<string | null>(null);
  if (!isAuthenticated || !user) return <Navigate to="/login" replace />;
  const program = programs[0];
  const orderedLessons = modules.
  filter((m) => m.programId === program.id).
  sort((a, b) => a.order - b.order).
  flatMap((m) =>
  lessons.
  filter((l) => l.moduleId === m.id).
  sort((a, b) => a.order - b.order)
  );
  const recommendedLesson = useMemo(() => {
    if (tensionFocus) {
      const matched = lessons.find(
        (l) =>
        l.focus.some((f) => f.toLowerCase().includes(tensionFocus)) &&
        !isLessonComplete(l.id)
      );
      if (matched) return matched;
    }
    const recentFeedback = user.progress.lessons.slice(-1)[0]?.feedback;
    let next =
    orderedLessons.find((l) => !isLessonComplete(l.id)) || orderedLessons[0];
    if (recentFeedback === 'negative') {
      const gentler = orderedLessons.find(
        (l) =>
        !isLessonComplete(l.id) && l.duration <= 18 && l.level === 'beginner'
      );
      if (gentler) next = gentler;
    }
    return next;
  }, [tensionFocus, user.progress.lessons, orderedLessons, isLessonComplete]);
  const explanation = tensionFocus ?
  `Adjusted for tension in your ${TENSION_AREAS.find((a) => a.id === tensionFocus)?.label.toLowerCase()}.` :
  explainRecommendation(user.profile);
  // Stats
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 6);
  weekStart.setHours(0, 0, 0, 0);
  const sessionsThisWeek = user.progress.lessons.filter(
    (l) => new Date(l.completedAt) >= weekStart
  ).length;
  const helpfulCount = user.progress.lessons.filter(
    (l) => l.feedback === 'positive'
  ).length;
  // Weekly activity chart (last 7 days)
  const weeklyActivity = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const result: {
      day: string;
      count: number;
      isToday: boolean;
    }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dayName = days[(d.getDay() + 6) % 7];
      const count = user.progress.lessons.filter((l) => {
        const c = new Date(l.completedAt);
        c.setHours(0, 0, 0, 0);
        return c.getTime() === d.getTime();
      }).length;
      result.push({
        day: dayName,
        count,
        isToday: i === 0
      });
    }
    return result;
  }, [user.progress.lessons]);
  const maxActivity = Math.max(1, ...weeklyActivity.map((w) => w.count));
  // Path
  const programModules = modules.
  filter((m) => m.programId === program.id).
  sort((a, b) => a.order - b.order);
  const moduleStatus = programModules.map((m) => {
    const ml = lessons.filter((l) => l.moduleId === m.id);
    const complete = ml.length > 0 && ml.every((l) => isLessonComplete(l.id));
    return {
      module: m,
      complete,
      total: ml.length,
      done: ml.filter((l) => isLessonComplete(l.id)).length
    };
  });
  const currentIdx = moduleStatus.findIndex((m) => !m.complete);
  // Recent sessions
  const recentSessions = [...user.progress.lessons].reverse().slice(0, 5);
  const upcomingEvent = seminars[0];
  const goalLabel = user.profile?.goal ? GOAL_LABEL[user.profile.goal] : null;
  const stats = [
  {
    label: 'Day streak',
    value: user.progress.streak,
    icon: FlameIcon,
    accent: 'clay',
    sub: user.progress.streak > 0 ? 'Keep going' : 'Start today'
  },
  {
    label: 'This week',
    value: sessionsThisWeek,
    icon: TrendingUpIcon,
    accent: 'sage',
    sub: `${sessionsThisWeek} sessions`
  },
  {
    label: 'Total sessions',
    value: user.progress.lessons.length,
    icon: BookOpenIcon,
    accent: 'slate',
    sub: 'All time'
  },
  {
    label: 'Helpful',
    value: helpfulCount,
    icon: ThumbsUpIcon,
    accent: 'sage',
    sub: 'Positive feedback'
  }];

  const accentMap: Record<string, string> = {
    sage: 'text-sage',
    clay: 'text-clay',
    slate: 'text-slate'
  };
  return (
    <div className="max-w-6xl">
      {/* Greeting */}
      <div className="mb-6 flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p className="text-xs text-slate/50 uppercase tracking-widest mb-1">
            {new Date().toLocaleDateString(undefined, {
              weekday: 'long',
              month: 'long',
              day: 'numeric'
            })}
          </p>
          <h1 className="text-2xl md:text-3xl font-serif text-slate">
            Hello, {user.name.split(' ')[0]}
          </h1>
        </div>
        {goalLabel &&
        <div className="flex items-center gap-2 text-xs bg-sage/10 text-sage px-3 py-1.5 rounded-full">
            <TargetIcon size={12} /> Goal: {goalLabel}
          </div>
        }
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s, i) =>
        <motion.div
          key={s.label}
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
            delay: i * 0.05
          }}
          className="bg-white border border-slate/10 rounded-xl p-5">
          
            <div className="flex items-center justify-between mb-3">
              <s.icon size={18} className={accentMap[s.accent]} />
            </div>
            <div className="text-2xl font-serif text-slate mb-1">{s.value}</div>
            <div className="text-xs text-slate/55 uppercase tracking-wider">
              {s.label}
            </div>
            <div className="text-xs text-slate/40 mt-1">{s.sub}</div>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Continue session — hero card */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.5
          }}
          className="lg:col-span-2 bg-slate text-offwhite rounded-xl p-6 md:p-8 relative overflow-hidden">
          
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-sage/15 blur-3xl pointer-events-none" />
          <div className="relative">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-sage-light mb-4">
              <SparklesIcon size={12} />
              {tensionFocus ? 'Adjusted for you' : "Today's session"}
            </div>
            <h2 className="text-2xl md:text-3xl font-serif mb-2 leading-tight">
              {recommendedLesson.title}
            </h2>
            <div className="flex items-center gap-3 text-sm text-offwhite/70 mb-2">
              <span className="flex items-center gap-1.5">
                <ClockIcon size={13} /> {recommendedLesson.duration} min
              </span>
              <span className="text-offwhite/30">·</span>
              <span className="capitalize">{recommendedLesson.level}</span>
            </div>
            <p className="text-sm text-offwhite/55 mb-6 max-w-md">
              {explanation}
            </p>

            {/* Tension shortcut chips */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {TENSION_AREAS.map((area) =>
              <button
                key={area.id}
                onClick={() =>
                setTensionFocus(tensionFocus === area.id ? null : area.id)
                }
                className={`px-3 py-1 rounded-full text-xs border transition-colors ${tensionFocus === area.id ? 'bg-sage border-sage text-offwhite' : 'border-offwhite/20 text-offwhite/70 hover:border-offwhite/50 hover:text-offwhite'}`}>
                
                  {area.label}
                </button>
              )}
            </div>

            <Link to={`/app/lesson/${recommendedLesson.id}`}>
              <motion.button
                whileHover={{
                  scale: 1.02
                }}
                whileTap={{
                  scale: 0.98
                }}
                className="inline-flex items-center gap-3 bg-sage hover:bg-sage-light text-offwhite px-5 py-3 rounded-lg font-medium text-sm transition-colors">
                
                <span className="w-7 h-7 rounded-full bg-offwhite/15 flex items-center justify-center">
                  <PlayIcon size={11} className="ml-0.5" />
                </span>
                Begin session
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Weekly activity chart */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.5,
            delay: 0.1
          }}
          className="bg-white border border-slate/10 rounded-xl p-6">
          
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-medium text-slate text-sm">Weekly activity</h3>
            <TrendingUpIcon size={14} className="text-sage" />
          </div>
          <p className="text-xs text-slate/55 mb-5">Sessions this week</p>
          <div className="flex items-end gap-2 h-32 mb-3">
            {weeklyActivity.map((w, i) => {
              const h = w.count > 0 ? w.count / maxActivity * 100 : 6;
              return (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-1.5 group">
                  
                  <div className="w-full flex-1 flex items-end">
                    <motion.div
                      initial={{
                        height: 0
                      }}
                      animate={{
                        height: `${h}%`
                      }}
                      transition={{
                        duration: 0.6,
                        delay: i * 0.05,
                        ease: 'easeOut'
                      }}
                      className={`w-full rounded-t-md ${w.count === 0 ? 'bg-slate/8' : w.isToday ? 'bg-sage' : 'bg-sage/50 group-hover:bg-sage/70'} transition-colors`} />
                    
                  </div>
                  <span
                    className={`text-[10px] ${w.isToday ? 'text-sage font-medium' : 'text-slate/45'}`}>
                    
                    {w.day}
                  </span>
                </div>);

            })}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Your Path */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.5,
            delay: 0.15
          }}
          className="lg:col-span-2 bg-white border border-slate/10 rounded-xl p-6">
          
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-medium text-slate text-sm">Your path</h3>
              <p className="text-xs text-slate/55">{program.title}</p>
            </div>
            <Link
              to="/app/learning"
              className="text-xs text-sage hover:text-sage-light flex items-center gap-1">
              
              Open program <ArrowRightIcon size={12} />
            </Link>
          </div>

          <div className="space-y-2">
            {moduleStatus.map((s, idx) => {
              const isCurrent = idx === currentIdx;
              const isLocked = currentIdx >= 0 && idx > currentIdx;
              return (
                <div
                  key={s.module.id}
                  className={`flex items-center gap-4 p-3 rounded-lg transition-all ${isCurrent ? 'bg-sage/8 border border-sage/25' : s.complete ? 'border border-slate/10' : 'border border-transparent'}`}>
                  
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${s.complete ? 'bg-sage text-offwhite' : isCurrent ? 'bg-sage/15 text-sage border-2 border-sage' : 'bg-slate/5 text-slate/30'}`}>
                    
                    {s.complete ?
                    <CheckIcon size={13} /> :
                    isLocked ?
                    <LockIcon size={11} /> :

                    <span className="text-xs font-medium">
                        {s.module.order}
                      </span>
                    }
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-sm font-medium ${isLocked ? 'text-slate/40' : 'text-slate'}`}>
                      
                      Week {s.module.order} · {s.module.title}
                    </div>
                    <div className="text-xs text-slate/45">
                      {s.complete ?
                      'Complete' :
                      isCurrent ?
                      `${s.done} of ${s.total} lessons` :
                      isLocked ?
                      'Coming soon' :
                      'Ready to start'}
                    </div>
                  </div>
                  {isCurrent &&
                  <ArrowRightIcon
                    size={14}
                    className="text-sage flex-shrink-0" />

                  }
                </div>);

            })}
          </div>
        </motion.div>

        {/* Upcoming event */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.5,
            delay: 0.2
          }}
          className="bg-white border border-slate/10 rounded-xl p-6 flex flex-col">
          
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-clay mb-3">
            <CalendarIcon size={12} /> Upcoming event
          </div>
          <h3 className="font-serif text-lg text-slate mb-3 leading-snug">
            {upcomingEvent.title}
          </h3>
          <div className="space-y-1.5 text-xs text-slate/60 mb-4">
            <div className="flex items-center gap-2">
              <CalendarIcon size={12} /> {upcomingEvent.date}
            </div>
            <div className="flex items-center gap-2">
              <MapPinIcon size={12} /> {upcomingEvent.location}
            </div>
          </div>
          <p className="text-xs text-slate/55 line-clamp-3 mb-4 flex-1">
            {upcomingEvent.description}
          </p>
          <Link
            to={`/seminars/${upcomingEvent.id}`}
            className="text-xs text-sage hover:text-sage-light flex items-center gap-1 mt-auto">
            
            View details <ArrowRightIcon size={12} />
          </Link>
        </motion.div>
      </div>

      {/* Recent sessions */}
      <motion.div
        initial={{
          opacity: 0,
          y: 10
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.5,
          delay: 0.25
        }}
        className="bg-white border border-slate/10 rounded-xl p-6">
        
        <h3 className="font-medium text-slate text-sm mb-5">Recent sessions</h3>
        {recentSessions.length === 0 ?
        <div className="text-center py-10">
            <p className="text-sm text-slate/55 mb-1">No sessions yet</p>
            <p className="text-xs text-slate/40">
              Begin your first lesson to start your journey.
            </p>
          </div> :

        <div className="divide-y divide-slate/5">
            {recentSessions.map((l) => {
            const lessonInfo = lessons.find((le) => le.id === l.lessonId);
            return (
              <div
                key={l.lessonId + l.completedAt}
                className="py-3 flex items-center justify-between gap-4">
                
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-sage/10 text-sage flex items-center justify-center flex-shrink-0">
                      <CheckIcon size={13} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate truncate">
                        {lessonInfo?.title || l.lessonId}
                      </div>
                      <div className="text-xs text-slate/50">
                        {new Date(l.completedAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric'
                      })}
                        {lessonInfo && ` · ${lessonInfo.duration} min`}
                      </div>
                    </div>
                  </div>
                  {l.feedback &&
                <span
                  className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-full font-medium flex-shrink-0 ${l.feedback === 'positive' ? 'bg-sage/15 text-sage' : l.feedback === 'negative' ? 'bg-clay/15 text-clay' : 'bg-slate/10 text-slate/55'}`}>
                  
                      {l.feedback === 'positive' ?
                  'Helpful' :
                  l.feedback === 'negative' ?
                  'Not for me' :
                  'Neutral'}
                    </span>
                }
                </div>);

          })}
          </div>
        }
      </motion.div>
    </div>);

}