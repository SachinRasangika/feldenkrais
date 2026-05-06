import React from 'react';
import { seminars } from '../../data/mockData';
import {
  PlusIcon,
  MapPinIcon,
  CalendarIcon,
  UserIcon,
  MoreHorizontalIcon } from
'lucide-react';
export function AdminEvents() {
  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif text-slate mb-1">
            Events
          </h1>
          <p className="text-sm text-slate/55">
            {seminars.length} upcoming seminars and workshops
          </p>
        </div>
        <button className="inline-flex items-center gap-2 bg-slate text-offwhite px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate/90 transition-colors">
          <PlusIcon size={14} /> New event
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {seminars.map((s) =>
        <div
          key={s.id}
          className="bg-white border border-slate/10 rounded-xl p-5">
          
            <div className="flex items-start justify-between mb-3">
              <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.type === 'Public' ? 'bg-sage/15 text-sage' : 'bg-clay/15 text-clay'}`}>
              
                {s.type}
              </span>
              <button className="p-1.5 rounded hover:bg-slate/5 text-slate/40">
                <MoreHorizontalIcon size={16} />
              </button>
            </div>
            <h3 className="font-medium text-slate mb-3">{s.title}</h3>
            <div className="space-y-1.5 text-xs text-slate/60">
              <div className="flex items-center gap-2">
                <CalendarIcon size={12} /> {s.date}
              </div>
              <div className="flex items-center gap-2">
                <MapPinIcon size={12} /> {s.location}
              </div>
              <div className="flex items-center gap-2">
                <UserIcon size={12} /> {s.instructor}
              </div>
            </div>
            <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate/5">
              <span className="text-sm font-medium text-slate">${s.price}</span>
              <span className="text-xs text-slate/50">— registered</span>
            </div>
          </div>
        )}
      </div>
    </div>);

}