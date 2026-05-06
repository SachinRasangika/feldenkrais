import React from 'react';
import { motion } from 'framer-motion';
import { adminAnalytics, recentActivity } from '../../data/adminData';
import {
  UsersIcon,
  ActivityIcon,
  PlayCircleIcon,
  CalendarIcon,
  TrendingUpIcon,
  ArrowUpRightIcon,
  ArrowRightIcon } from
'lucide-react';
export function AdminDashboard() {
  const stats = [
  {
    label: 'Total users',
    value: adminAnalytics.totalUsers.toLocaleString(),
    delta: '+12%',
    deltaPositive: true,
    sub: 'vs last month',
    icon: UsersIcon,
    sparkline: [38, 42, 41, 47, 50, 55, 58, 62]
  },
  {
    label: 'Active users',
    value: adminAnalytics.activeUsers.toLocaleString(),
    delta: '+5%',
    deltaPositive: true,
    sub: 'last 7 days',
    icon: ActivityIcon,
    sparkline: [60, 58, 62, 65, 64, 68, 70, 72]
  },
  {
    label: 'Sessions this week',
    value: adminAnalytics.sessionsThisWeek.toLocaleString(),
    delta: '+18%',
    deltaPositive: true,
    sub: 'vs last week',
    icon: PlayCircleIcon,
    sparkline: [42, 51, 49, 63, 58, 71, 68, 75]
  },
  {
    label: 'Upcoming events',
    value: adminAnalytics.upcomingEvents.toString(),
    delta: '2 this week',
    deltaPositive: null,
    sub: 'Next: Tue',
    icon: CalendarIcon,
    sparkline: null
  }];

  const maxEng = Math.max(...adminAnalytics.weeklyEngagement);
  return (
    <div className="max-w-6xl">
      <div className="mb-8 flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p className="text-xs text-slate/50 uppercase tracking-widest mb-1">
            Overview
          </p>
          <h1 className="text-2xl md:text-3xl font-serif text-slate">
            Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-xs px-3 py-1.5 rounded-lg border border-slate/15 bg-white text-slate/70 hover:text-slate transition-colors">
            Last 7 days
          </button>
          <button className="text-xs px-3 py-1.5 rounded-lg bg-slate text-offwhite hover:bg-slate/90 transition-colors">
            Export
          </button>
        </div>
      </div>

      {/* Stat tiles with sparklines */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s, i) => {
          const sparkMax = s.sparkline ? Math.max(...s.sparkline) : 1;
          return (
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
              className="bg-white border border-slate/10 rounded-xl p-5 group hover:border-slate/20 transition-colors">
              
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-sage/10 text-sage flex items-center justify-center">
                  <s.icon size={16} />
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${s.deltaPositive === true ? 'bg-sage/10 text-sage' : s.deltaPositive === false ? 'bg-clay/10 text-clay' : 'bg-slate/5 text-slate/60'}`}>
                  
                  {s.deltaPositive === true && <ArrowUpRightIcon size={10} />}
                  {s.delta}
                </span>
              </div>
              <div className="text-2xl font-serif text-slate">{s.value}</div>
              <div className="flex items-center justify-between mt-1">
                <div>
                  <div className="text-xs text-slate/55">{s.label}</div>
                  <div className="text-[10px] text-slate/40 mt-0.5">
                    {s.sub}
                  </div>
                </div>
                {s.sparkline &&
                <svg
                  width="60"
                  height="24"
                  viewBox="0 0 60 24"
                  className="overflow-visible">
                  
                    <polyline
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-sage"
                    points={s.sparkline.
                    map((v, idx) => {
                      const x = idx / (s.sparkline!.length - 1) * 58 + 1;
                      const y = 22 - v / sparkMax * 20;
                      return `${x},${y}`;
                    }).
                    join(' ')} />
                  
                  </svg>
                }
              </div>
            </motion.div>);

        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Engagement chart */}
        <div className="lg:col-span-2 bg-white border border-slate/10 rounded-xl p-6">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h3 className="font-medium text-slate text-sm">
                Weekly engagement
              </h3>
              <p className="text-xs text-slate/55 mt-0.5">
                Sessions completed, last 7 days
              </p>
            </div>
            <TrendingUpIcon size={16} className="text-sage" />
          </div>
          <div className="flex items-end gap-3 h-56 mt-6">
            {adminAnalytics.weeklyEngagement.map((v, i) => {
              const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
              const h = v / maxEng * 100;
              const isToday = i === adminAnalytics.weeklyEngagement.length - 1;
              return (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-2 group">
                  
                  <div className="text-[10px] text-slate/45 opacity-0 group-hover:opacity-100 transition-opacity">
                    {v}
                  </div>
                  <div className="w-full flex-1 flex items-end">
                    <motion.div
                      initial={{
                        height: 0
                      }}
                      animate={{
                        height: `${h}%`
                      }}
                      transition={{
                        duration: 0.7,
                        delay: i * 0.05,
                        ease: 'easeOut'
                      }}
                      className={`w-full rounded-t-md transition-colors ${isToday ? 'bg-sage' : 'bg-sage/40 group-hover:bg-sage/70'}`} />
                    
                  </div>
                  <span
                    className={`text-xs ${isToday ? 'text-sage font-medium' : 'text-slate/50'}`}>
                    
                    {days[i]}
                  </span>
                </div>);

            })}
          </div>
        </div>

        {/* Top lessons */}
        <div className="bg-white border border-slate/10 rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-medium text-slate text-sm">Top lessons</h3>
            <button className="text-xs text-sage hover:text-sage-light flex items-center gap-1">
              See all <ArrowRightIcon size={11} />
            </button>
          </div>
          <div className="space-y-4">
            {adminAnalytics.topLessons.map((l, i) =>
            <div key={l.title}>
                <div className="flex justify-between items-baseline mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[10px] text-slate/35 font-mono w-4">
                      {(i + 1).toString().padStart(2, '0')}
                    </span>
                    <span className="text-sm text-slate truncate">
                      {l.title}
                    </span>
                  </div>
                  <span className="text-xs text-slate/55 flex-shrink-0">
                    {l.completions}
                  </span>
                </div>
                <div className="h-1.5 bg-slate/5 rounded-full overflow-hidden ml-6">
                  <motion.div
                  initial={{
                    width: 0
                  }}
                  animate={{
                    width: `${l.rating}%`
                  }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.1
                  }}
                  className="h-full bg-sage rounded-full" />
                
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-white border border-slate/10 rounded-xl p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-medium text-slate text-sm">Recent activity</h3>
            <p className="text-xs text-slate/55 mt-0.5">
              Live feed of platform events
            </p>
          </div>
          <button className="text-xs text-sage hover:text-sage-light flex items-center gap-1">
            View all <ArrowRightIcon size={11} />
          </button>
        </div>
        <div className="divide-y divide-slate/5">
          {recentActivity.map((a, i) =>
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              x: -5
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.3,
              delay: i * 0.04
            }}
            className="py-3 flex items-center justify-between gap-4">
            
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-sage/15 text-sage flex items-center justify-center text-sm font-medium flex-shrink-0">
                  {a.user.charAt(0)}
                </div>
                <div className="min-w-0 text-sm">
                  <span className="text-slate font-medium">{a.user}</span>
                  <span className="text-slate/55"> {a.action} </span>
                  {a.target && <span className="text-slate">{a.target}</span>}
                </div>
              </div>
              <span className="text-xs text-slate/50 flex-shrink-0 whitespace-nowrap">
                {a.time}
              </span>
            </motion.div>
          )}
        </div>
      </div>
    </div>);

}