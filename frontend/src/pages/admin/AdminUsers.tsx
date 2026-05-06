import React, { useState } from 'react';
import { adminUsers } from '../../data/adminData';
import {
  SearchIcon,
  MoreHorizontalIcon,
  PlusIcon,
  FlameIcon } from
'lucide-react';
export function AdminUsers() {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const filtered = adminUsers.filter((u) => {
    const matchesQuery =
    !query ||
    u.name.toLowerCase().includes(query.toLowerCase()) ||
    u.email.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === 'all' || u.status === statusFilter;
    return matchesQuery && matchesStatus;
  });
  const statusColor = (s: string) => {
    if (s === 'active') return 'bg-sage/15 text-sage';
    if (s === 'inactive') return 'bg-slate/10 text-slate/60';
    return 'bg-clay/15 text-clay';
  };
  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif text-slate mb-1">
            Users
          </h1>
          <p className="text-sm text-slate/55">
            {adminUsers.length} total members
          </p>
        </div>
        <button className="inline-flex items-center gap-2 bg-slate text-offwhite px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate/90 transition-colors">
          <PlusIcon size={14} /> Invite user
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate/10 rounded-xl p-4 mb-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <SearchIcon
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate/40" />
          
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-4 py-2.5 border border-slate/15 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage" />
          
        </div>
        <div className="flex gap-1 bg-slate/5 p-1 rounded-lg">
          {['all', 'active', 'inactive', 'pending'].map((s) =>
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 text-xs rounded-md capitalize transition-colors ${statusFilter === s ? 'bg-white text-slate shadow-sm' : 'text-slate/60 hover:text-slate'}`}>
            
              {s}
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate/[0.02] border-b border-slate/10">
              <tr className="text-left text-xs uppercase tracking-wider text-slate/50">
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Program</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Progress</th>
                <th className="px-5 py-3 font-medium">Joined</th>
                <th className="px-5 py-3 font-medium w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate/5">
              {filtered.map((u) =>
              <tr
                key={u.id}
                className="hover:bg-slate/[0.02] transition-colors">
                
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-sage/15 text-sage flex items-center justify-center text-xs font-medium flex-shrink-0">
                        {u.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-slate truncate">
                          {u.name}
                        </div>
                        <div className="text-xs text-slate/55 truncate">
                          {u.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate/70">{u.program}</td>
                  <td className="px-5 py-3">
                    <span
                    className={`inline-block text-xs px-2 py-0.5 rounded-full capitalize font-medium ${statusColor(u.status)}`}>
                    
                      {u.status}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-slate font-medium">
                        {u.lessonsCompleted}
                      </span>
                      <span className="text-slate/40">lessons</span>
                      {u.streak > 0 &&
                    <span className="flex items-center gap-1 text-clay">
                          <FlameIcon size={11} /> {u.streak}
                        </span>
                    }
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate/55 text-xs">
                    {new Date(u.joined).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                  </td>
                  <td className="px-5 py-3">
                    <button
                    className="p-1.5 rounded hover:bg-slate/5 text-slate/40 hover:text-slate"
                    aria-label="More">
                    
                      <MoreHorizontalIcon size={16} />
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 &&
        <div className="text-center py-16 text-slate/50 text-sm">
            No users match your search.
          </div>
        }
      </div>
    </div>);

}