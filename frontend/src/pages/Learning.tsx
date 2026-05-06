import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/layout/PageTransition';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { programs, modules, lessons } from '../data/lessons';
import {
  CheckCircle2Icon,
  LockIcon,
  PlayCircleIcon,
  ClockIcon,
  FlameIcon } from
'lucide-react';
export function Learning() {
  const { user, isAuthenticated, isLessonComplete } = useAuth();
  if (!isAuthenticated || !user) return <Navigate to="/login" replace />;
  const program = programs[0];
  const programLessons = lessons.filter(
    (l) => modules.find((m) => m.id === l.moduleId)?.programId === program.id
  );
  const completedCount = programLessons.filter((l) =>
  isLessonComplete(l.id)
  ).length;
  const totalCount = programLessons.length;
  const percent = Math.round(completedCount / totalCount * 100);
  // Find next lesson (first not complete in module order)
  const orderedLessons = modules.
  filter((m) => m.programId === program.id).
  sort((a, b) => a.order - b.order).
  flatMap((m) =>
  lessons.
  filter((l) => l.moduleId === m.id).
  sort((a, b) => a.order - b.order)
  );
  const nextLesson =
  orderedLessons.find((l) => !isLessonComplete(l.id)) || orderedLessons[0];
  // A module unlocks once the previous module's lessons are all complete
  const isModuleUnlocked = (moduleOrder: number) => {
    if (moduleOrder === 1) return true;
    const prevModule = modules.find(
      (m) => m.order === moduleOrder - 1 && m.programId === program.id
    );
    if (!prevModule) return true;
    const prevLessons = lessons.filter((l) => l.moduleId === prevModule.id);
    return prevLessons.every((l) => isLessonComplete(l.id));
  };
  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-6 max-w-5xl mx-auto">
        {/* Program Header */}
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
          }}
          className="mb-12">
          
          <p className="text-xs uppercase tracking-widest text-sage mb-3">
            Your Program
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-slate mb-3">
            {program.title}
          </h1>
          <p className="text-slate/70 font-light text-lg max-w-2xl">
            {program.description}
          </p>
        </motion.div>

        {/* Progress + Continue */}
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
            delay: 0.1
          }}
          className="bg-slate text-offwhite p-8 md:p-10 rounded-sm mb-16">
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-sage-light mb-2">
                Continue where you left off
              </div>
              <h2 className="text-2xl md:text-3xl font-serif">
                {nextLesson.title}
              </h2>
              <div className="flex items-center gap-4 mt-3 text-sm text-offwhite/70 font-light">
                <span className="flex items-center gap-1.5">
                  <ClockIcon size={14} /> {nextLesson.duration} min
                </span>
                <span className="capitalize">{nextLesson.level}</span>
              </div>
            </div>
            <Link to={`/app/lesson/${nextLesson.id}`}>
              <Button className="bg-sage hover:bg-sage-light">
                <PlayCircleIcon size={18} className="mr-2" />
                Begin lesson
              </Button>
            </Link>
          </div>

          <div className="flex items-center justify-between text-xs text-offwhite/60 mb-2">
            <span>
              {completedCount} of {totalCount} lessons complete
            </span>
            <span>{percent}%</span>
          </div>
          <div className="h-1.5 bg-offwhite/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-sage"
              initial={{
                width: 0
              }}
              animate={{
                width: `${percent}%`
              }}
              transition={{
                duration: 1,
                ease: 'easeOut'
              }} />
            
          </div>

          {user.progress.streak > 0 &&
          <div className="mt-6 inline-flex items-center gap-2 text-sm text-clay-light">
              <FlameIcon size={16} />
              <span>{user.progress.streak}-day streak — keep going</span>
            </div>
          }
        </motion.div>

        {/* Curriculum */}
        <div className="space-y-6">
          <h2 className="font-serif text-2xl text-slate mb-4">Curriculum</h2>
          {modules.
          filter((m) => m.programId === program.id).
          map((mod, idx) => {
            const unlocked = isModuleUnlocked(mod.order);
            const modLessons = lessons.
            filter((l) => l.moduleId === mod.id).
            sort((a, b) => a.order - b.order);
            const modCompleted = modLessons.filter((l) =>
            isLessonComplete(l.id)
            ).length;
            const isDone =
            modCompleted === modLessons.length && modLessons.length > 0;
            return (
              <motion.div
                key={mod.id}
                initial={{
                  opacity: 0,
                  y: 20
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.05
                }}
                className={`border rounded-sm overflow-hidden transition-all ${unlocked ? 'border-slate/15 bg-white' : 'border-slate/10 bg-slate/[0.02]'}`}>
                
                  <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isDone ? 'bg-sage text-offwhite' : unlocked ? 'bg-sage/15 text-sage' : 'bg-slate/10 text-slate/40'}`}>
                      
                        {isDone ?
                      <CheckCircle2Icon size={18} /> :
                      unlocked ?
                      <span className="font-serif text-sm">
                            {mod.order}
                          </span> :

                      <LockIcon size={14} />
                      }
                      </div>
                      <div className="min-w-0">
                        <div
                        className={`font-serif text-lg ${unlocked ? 'text-slate' : 'text-slate/40'}`}>
                        
                          {mod.title}
                        </div>
                        <div className="text-sm text-slate/50 font-light">
                          {mod.subtitle}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-slate/50 font-light flex-shrink-0 ml-4">
                      {unlocked ?
                    `${modCompleted}/${modLessons.length}` :
                    'Locked'}
                    </div>
                  </div>

                  {unlocked && modLessons.length > 0 &&
                <div className="border-t border-slate/10 divide-y divide-slate/5">
                      {modLessons.map((lesson) => {
                    const done = isLessonComplete(lesson.id);
                    return (
                      <Link
                        key={lesson.id}
                        to={`/app/lesson/${lesson.id}`}
                        className="flex items-center justify-between px-6 py-4 hover:bg-sage/5 transition-colors group">
                        
                            <div className="flex items-center gap-4 min-w-0">
                              <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 border ${done ? 'bg-sage border-sage text-offwhite' : 'border-slate/20 text-slate/40'}`}>
                            
                                {done ?
                            <CheckCircle2Icon size={12} /> :

                            <PlayCircleIcon size={12} />
                            }
                              </div>
                              <span
                            className={`font-medium text-sm ${done ? 'text-slate/60' : 'text-slate'} group-hover:text-sage transition-colors truncate`}>
                            
                                {lesson.title}
                              </span>
                            </div>
                            <span className="text-xs text-slate/40 flex-shrink-0 ml-4">
                              {lesson.duration} min
                            </span>
                          </Link>);

                  })}
                    </div>
                }
                </motion.div>);

          })}
        </div>
      </div>
    </PageTransition>);

}