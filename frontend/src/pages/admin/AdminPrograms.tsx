import React from 'react';
import { programs, modules, lessons } from '../../data/lessons';
import { PlusIcon, EditIcon, ChevronRightIcon } from 'lucide-react';
export function AdminPrograms() {
  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif text-slate mb-1">
            Programs
          </h1>
          <p className="text-sm text-slate/55">
            Curriculum and module structure
          </p>
        </div>
        <button className="inline-flex items-center gap-2 bg-slate text-offwhite px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate/90 transition-colors">
          <PlusIcon size={14} /> New program
        </button>
      </div>

      <div className="space-y-4">
        {programs.map((p) => {
          const programModules = modules.
          filter((m) => m.programId === p.id).
          sort((a, b) => a.order - b.order);
          const totalLessons = lessons.filter((l) =>
          programModules.some((m) => m.id === l.moduleId)
          ).length;
          return (
            <div
              key={p.id}
              className="bg-white border border-slate/10 rounded-xl overflow-hidden">
              
              <div className="p-6 border-b border-slate/10 flex items-start justify-between">
                <div className="min-w-0">
                  <h2 className="font-serif text-xl text-slate mb-1">
                    {p.title}
                  </h2>
                  <p className="text-sm text-slate/60 mb-3">{p.description}</p>
                  <div className="flex items-center gap-4 text-xs text-slate/55">
                    <span>{p.totalWeeks} weeks</span>
                    <span>·</span>
                    <span>{programModules.length} modules</span>
                    <span>·</span>
                    <span>{totalLessons} lessons</span>
                  </div>
                </div>
                <button className="p-2 rounded-lg hover:bg-slate/5 text-slate/50 hover:text-slate flex-shrink-0">
                  <EditIcon size={15} />
                </button>
              </div>

              <div className="divide-y divide-slate/5">
                {programModules.map((m) => {
                  const moduleLessons = lessons.filter(
                    (l) => l.moduleId === m.id
                  );
                  return (
                    <div
                      key={m.id}
                      className="px-6 py-4 flex items-center justify-between hover:bg-slate/[0.02] transition-colors">
                      
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-sage/10 text-sage flex items-center justify-center text-xs font-medium flex-shrink-0">
                          {m.order}
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-slate text-sm">
                            {m.title}
                          </div>
                          <div className="text-xs text-slate/50 truncate">
                            {m.subtitle}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate/50 flex-shrink-0">
                        <span>{moduleLessons.length} lessons</span>
                        <ChevronRightIcon size={14} />
                      </div>
                    </div>);

                })}
              </div>
            </div>);

        })}
      </div>
    </div>);

}