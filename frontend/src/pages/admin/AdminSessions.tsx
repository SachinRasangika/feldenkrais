import React, { useState } from 'react';
import { lessons, modules } from '../../data/lessons';
import {
  PlusIcon,
  ClockIcon,
  MoreHorizontalIcon,
  SearchIcon } from
'lucide-react';
export function AdminSessions() {
  const [query, setQuery] = useState('');
  const filtered = lessons.filter((l) =>
  l.title.toLowerCase().includes(query.toLowerCase())
  );
  const levelColor: Record<string, string> = {
    beginner: 'bg-sage/15 text-sage',
    intermediate: 'bg-clay/15 text-clay',
    advanced: 'bg-slate/10 text-slate'
  };
  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif text-slate mb-1">
            Sessions
          </h1>
          <p className="text-sm text-slate/55">
            {lessons.length} lessons across all programs
          </p>
        </div>
        <button className="inline-flex items-center gap-2 bg-slate text-offwhite px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate/90 transition-colors">
          <PlusIcon size={14} /> New session
        </button>
      </div>

      <div className="bg-white border border-slate/10 rounded-xl p-4 mb-4">
        <div className="relative">
          <SearchIcon
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate/40" />
          
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sessions..."
            className="w-full pl-10 pr-4 py-2.5 border border-slate/15 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage" />
          
        </div>
      </div>

      <div className="bg-white border border-slate/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate/[0.02] border-b border-slate/10">
              <tr className="text-left text-xs uppercase tracking-wider text-slate/50">
                <th className="px-5 py-3 font-medium">Session</th>
                <th className="px-5 py-3 font-medium">Module</th>
                <th className="px-5 py-3 font-medium">Level</th>
                <th className="px-5 py-3 font-medium">Duration</th>
                <th className="px-5 py-3 font-medium">Focus</th>
                <th className="px-5 py-3 font-medium w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate/5">
              {filtered.map((l) => {
                const mod = modules.find((m) => m.id === l.moduleId);
                return (
                  <tr
                    key={l.id}
                    className="hover:bg-slate/[0.02] transition-colors">
                    
                    <td className="px-5 py-3">
                      <div className="font-medium text-slate">{l.title}</div>
                      <div className="text-xs text-slate/50 truncate max-w-md">
                        {l.description}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-slate/70 text-xs">
                      {mod?.title || '—'}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-block text-xs px-2 py-0.5 rounded-full capitalize font-medium ${levelColor[l.level]}`}>
                        
                        {l.level}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="inline-flex items-center gap-1 text-slate/70 text-xs">
                        <ClockIcon size={12} /> {l.duration} min
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex flex-wrap gap-1">
                        {l.focus.map((f) =>
                        <span
                          key={f}
                          className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-slate/5 text-slate/60 rounded">
                          
                            {f}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <button
                        className="p-1.5 rounded hover:bg-slate/5 text-slate/40 hover:text-slate"
                        aria-label="More">
                        
                        <MoreHorizontalIcon size={16} />
                      </button>
                    </td>
                  </tr>);

              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 &&
        <div className="text-center py-16 text-slate/50 text-sm">
            No sessions match your search.
          </div>
        }
      </div>
    </div>);

}