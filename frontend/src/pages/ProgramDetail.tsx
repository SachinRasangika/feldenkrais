import React, { useEffect } from 'react';
import { useParams, Link, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { programs, modules, lessons } from '../data/lessons';
import {
  PlayIcon,
  CheckIcon,
  LockIcon,
  ClockIcon,
  ArrowRightIcon,
  AwardIcon,
  ArrowLeftIcon,
  UserIcon,
  BookOpenIcon } from
'lucide-react';
export function ProgramDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    user,
    isSubscribed,
    isLessonComplete,
    isProgramComplete,
    markProgramComplete
  } = useAuth();
  const program = programs.find((p) => p.id === id);
  if (!program) return <Navigate to="/app/programs" replace />;
  const subscribed = isSubscribed(program.id);
  const programModules = modules.
  filter((m) => m.programId === program.id).
  sort((a, b) => a.order - b.order);
  const programLessons = lessons.filter((l) =>
  programModules.some((m) => m.id === l.moduleId)
  );
  const completedCount = programLessons.filter((l) =>
  isLessonComplete(l.id)
  ).length;
  const totalCount = programLessons.length;
  const percent =
  totalCount > 0 ? Math.round(completedCount / totalCount * 100) : 0;
  const allComplete = totalCount > 0 && completedCount === totalCount;
  // Auto-issue certificate when all lessons done
  useEffect(() => {
    if (allComplete && !isProgramComplete(program.id)) {
      markProgramComplete(program.id);
    }
  }, [allComplete, program.id]);
  const orderedLessons = programModules.flatMap((m) =>
  lessons.
  filter((l) => l.moduleId === m.id).
  sort((a, b) => a.order - b.order)
  );
  const nextLesson =
  orderedLessons.find((l) => !isLessonComplete(l.id)) || orderedLessons[0];
  const isModuleUnlocked = (moduleOrder: number) => {
    if (!subscribed) return false;
    if (moduleOrder === 1) return true;
    const prev = programModules.find((m) => m.order === moduleOrder - 1);
    if (!prev) return true;
    return lessons.
    filter((l) => l.moduleId === prev.id).
    every((l) => isLessonComplete(l.id));
  };
  return (
    <div className="max-w-5xl">
      <button
        onClick={() => navigate('/app/programs')}
        className="inline-flex items-center gap-1.5 text-xs text-slate/55 hover:text-slate mb-6 transition-colors">
        
        <ArrowLeftIcon size={12} /> Back to programs
      </button>

      {/* Hero */}
      <div className="bg-white border border-slate/10 rounded-xl overflow-hidden mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative h-64 md:h-auto">
            <img
              src={program.image}
              alt={program.title}
              className="w-full h-full object-cover" />
            
          </div>
          <div className="p-6 md:p-8 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] uppercase tracking-widest text-sage font-medium">
                {program.level}
              </span>
              {subscribed &&
              <span className="text-[10px] uppercase tracking-widest bg-sage/10 text-sage px-2 py-0.5 rounded-full">
                  Enrolled
                </span>
              }
            </div>
            <h1 className="text-2xl md:text-3xl font-serif text-slate mb-2 leading-tight">
              {program.title}
            </h1>
            <p className="text-sm text-slate/65 mb-5">{program.description}</p>

            <div className="flex items-center gap-4 text-xs text-slate/60 mb-5">
              <span className="flex items-center gap-1.5">
                <ClockIcon size={12} /> {program.totalWeeks} weeks
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpenIcon size={12} /> {totalCount} lessons
              </span>
              <span className="flex items-center gap-1.5">
                <UserIcon size={12} /> {program.instructor}
              </span>
            </div>

            {subscribed ?
            <>
                <div className="mb-5">
                  <div className="flex justify-between text-xs text-slate/60 mb-1.5">
                    <span>
                      {completedCount} of {totalCount} complete
                    </span>
                    <span className="font-medium text-slate">{percent}%</span>
                  </div>
                  <div className="h-1.5 bg-slate/5 rounded-full overflow-hidden">
                    <motion.div
                    initial={{
                      width: 0
                    }}
                    animate={{
                      width: `${percent}%`
                    }}
                    transition={{
                      duration: 0.8
                    }}
                    className="h-full bg-sage rounded-full" />
                  
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <Link
                  to={`/app/lesson/${nextLesson.id}`}
                  className="inline-flex items-center gap-2 bg-slate text-offwhite px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate/90 transition-colors">
                  
                    <PlayIcon size={12} />{' '}
                    {completedCount === 0 ? 'Start program' : 'Continue'}
                  </Link>
                  {allComplete && program.certificate &&
                <Link
                  to={`/app/certificate/${program.id}`}
                  className="inline-flex items-center gap-2 border border-clay/40 text-clay px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-clay/5 transition-colors">
                  
                      <AwardIcon size={12} /> View certificate
                    </Link>
                }
                </div>
              </> :

            <div className="mt-auto flex items-end justify-between pt-3 border-t border-slate/10">
                <div>
                  <div className="text-2xl font-serif text-slate">
                    ${program.price}
                  </div>
                  {program.monthly &&
                <div className="text-xs text-slate/50">
                      or ${program.monthly}/month
                    </div>
                }
                </div>
                <Link
                to="/app/programs"
                className="bg-slate text-offwhite px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate/90 transition-colors">
                
                  Enroll →
                </Link>
              </div>
            }
          </div>
        </div>
      </div>

      {/* Highlights */}
      {!subscribed &&
      <div className="bg-white border border-slate/10 rounded-xl p-6 mb-6">
          <h3 className="font-medium text-slate text-sm mb-4">
            What's included
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {program.includes.map((inc) =>
          <div
            key={inc}
            className="flex items-start gap-2 text-sm text-slate/70">
            
                <CheckIcon
              size={14}
              className="text-sage mt-0.5 flex-shrink-0" />
            {' '}
                {inc}
              </div>
          )}
          </div>
        </div>
      }

      {/* Curriculum */}
      <div className="bg-white border border-slate/10 rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate/10">
          <h3 className="font-medium text-slate text-sm">Curriculum</h3>
          <p className="text-xs text-slate/55 mt-0.5">
            {programModules.length} modules · {totalCount} lessons
          </p>
        </div>

        <div className="divide-y divide-slate/10">
          {programModules.map((mod) => {
            const modLessons = lessons.
            filter((l) => l.moduleId === mod.id).
            sort((a, b) => a.order - b.order);
            const modDone = modLessons.filter((l) =>
            isLessonComplete(l.id)
            ).length;
            const unlocked = isModuleUnlocked(mod.order);
            const moduleComplete =
            modDone === modLessons.length && modLessons.length > 0;
            return (
              <div key={mod.id}>
                <div className="px-6 py-4 bg-slate/[0.015] flex items-center justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${moduleComplete ? 'bg-sage text-offwhite' : unlocked ? 'bg-sage/15 text-sage' : 'bg-slate/8 text-slate/35'}`}>
                      
                      {moduleComplete ?
                      <CheckIcon size={14} /> :
                      unlocked ?
                      <span className="text-xs font-medium">{mod.order}</span> :

                      <LockIcon size={11} />
                      }
                    </div>
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-medium ${unlocked ? 'text-slate' : 'text-slate/40'}`}>
                        
                        {mod.title}
                      </div>
                      <div className="text-xs text-slate/50">
                        {mod.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-slate/50 flex-shrink-0">
                    {modDone}/{modLessons.length}
                  </span>
                </div>

                {unlocked &&
                <div>
                    {modLessons.map((lesson) => {
                    const done = isLessonComplete(lesson.id);
                    return (
                      <Link
                        key={lesson.id}
                        to={subscribed ? `/app/lesson/${lesson.id}` : '#'}
                        className={`flex items-center justify-between px-6 py-3 hover:bg-sage/5 transition-colors group ${!subscribed ? 'pointer-events-none opacity-60' : ''}`}>
                        
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 border ${done ? 'bg-sage border-sage text-offwhite' : 'border-slate/20 text-slate/40'}`}>
                            
                              {done ?
                            <CheckIcon size={11} /> :

                            <PlayIcon size={9} className="ml-0.5" />
                            }
                            </div>
                            <div className="min-w-0">
                              <div
                              className={`text-sm ${done ? 'text-slate/60' : 'text-slate'} truncate group-hover:text-sage transition-colors`}>
                              
                                {lesson.title}
                              </div>
                              <div className="text-[11px] text-slate/45">
                                {lesson.duration} min · {lesson.level}
                              </div>
                            </div>
                          </div>
                          {subscribed &&
                        <ArrowRightIcon
                          size={12}
                          className="text-slate/30 flex-shrink-0 ml-3 group-hover:text-sage transition-colors" />

                        }
                        </Link>);

                  })}
                  </div>
                }
              </div>);

          })}
        </div>
      </div>
    </div>);

}