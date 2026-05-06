import React from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarIcon,
  MapPinIcon,
  UserIcon,
  ClockIcon,
  LayersIcon,
  CheckCircle2Icon } from
'lucide-react';
import type { Seminar } from '../../data/mockData';

export function EventCard({ event }: {event: Seminar;}) {
  const cardHighlights = event.highlights.slice(0, 3);
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg md:rounded-2xl">
      <div className="relative h-52 overflow-hidden md:h-56">
        <img
          src={event.image}
          alt={event.title}
          className="absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
        
        <div className="absolute inset-0 z-[1] bg-slate/20 transition-colors duration-500 group-hover:bg-slate/10" />
        <div className="absolute left-4 top-4 z-[2] flex flex-wrap gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate shadow-sm backdrop-blur-sm">
            {event.type}
          </span>
          <span className="rounded-full bg-slate/90 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-offwhite">
            {event.duration.split('·')[0]?.trim()}
          </span>
        </div>
      </div>

      <div className="flex flex-grow flex-col p-6 md:p-7">
        <h3 className="mb-3 font-serif text-xl text-slate transition-colors group-hover:text-sage md:text-2xl">
          {event.title}
        </h3>
        <p className="mb-5 line-clamp-3 text-sm font-light leading-relaxed text-slate/75 md:text-[15px]">
          {event.summary}
        </p>

        <ul className="mb-6 space-y-2 border-y border-slate/10 py-4">
          {cardHighlights.map((line, i) =>
          <li key={i} className="flex gap-2 text-xs font-light leading-snug text-slate/70 md:text-sm">
              <CheckCircle2Icon
              className="mt-0.5 h-4 w-4 shrink-0 text-sage"
              strokeWidth={1.75} />
              
              <span>{line}</span>
            </li>
          )}
        </ul>

        <div className="mt-auto space-y-2.5 text-sm font-light text-slate/80">
          <div className="flex items-start gap-2.5">
            <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
            <span>{event.duration}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <LayersIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
            <span>{event.format}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <UserIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
            <span>
              {event.instructor}
              <span className="mt-0.5 block text-xs text-slate/50">
                {event.instructorRole}
              </span>
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate/10 pt-5">
          <div>
            <span className="font-semibold text-slate">${event.price}</span>
            <span className="ml-2 text-xs font-medium text-sage">
              {event.spotsAvailable} spots left
            </span>
          </div>
          <Link
            to={`/seminars/${event.id}`}
            className="text-sm font-medium text-sage transition-colors hover:text-slate">
            
            View details →
          </Link>
        </div>
      </div>
    </div>);

}
