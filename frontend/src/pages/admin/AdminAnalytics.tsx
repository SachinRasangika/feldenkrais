import React from 'react';
import { motion } from 'framer-motion';
import { adminAnalytics } from '../../data/adminData';
import {
  TrendingUpIcon,
  UsersIcon,
  CheckCircle2Icon,
  ThumbsUpIcon } from
'lucide-react';
export function AdminAnalytics() {
  const metrics = [
  {
    label: 'Profile completion rate',
    value: `${adminAnalytics.profileCompletion}%`,
    icon: CheckCircle2Icon
  },
  {
    label: 'Active user ratio',
    value: `${Math.round(adminAnalytics.activeUsers / adminAnalytics.totalUsers * 100)}%`,
    icon: UsersIcon
  },
  {
    label: 'Avg. positive feedback',
    value: '88%',
    icon: ThumbsUpIcon
  },
  {
    label: 'Week-over-week growth',
    value: '+12%',
    icon: TrendingUpIcon
  }];

  const maxEng = Math.max(...adminAnalytics.weeklyEngagement);
  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-serif text-slate mb-1">
          Analytics
        </h1>
        <p className="text-sm text-slate/55">
          Engagement and performance metrics
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {metrics.map((m, i) =>
        <motion.div
          key={m.label}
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
          
            <m.icon size={18} className="text-sage mb-3" />
            <div className="text-2xl font-serif text-slate mb-1">{m.value}</div>
            <div className="text-xs text-slate/55 uppercase tracking-wider leading-tight">
              {m.label}
            </div>
          </motion.div>
        )}
      </div>

      <div className="bg-white border border-slate/10 rounded-xl p-6 mb-6">
        <h3 className="font-medium text-slate mb-1">Weekly engagement</h3>
        <p className="text-xs text-slate/55 mb-6">Sessions completed per day</p>
        <div className="flex items-end gap-3 h-56">
          {adminAnalytics.weeklyEngagement.map((v, i) => {
            const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            const h = v / maxEng * 100;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="text-xs text-slate/50 font-medium">{v}</div>
                <div className="w-full flex-1 flex items-end">
                  <motion.div
                    initial={{
                      height: 0
                    }}
                    animate={{
                      height: `${h}%`
                    }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.06,
                      ease: 'easeOut'
                    }}
                    className="w-full bg-sage rounded-t-md" />
                  
                </div>
                <span className="text-xs text-slate/50">{days[i]}</span>
              </div>);

          })}
        </div>
      </div>

      <div className="bg-white border border-slate/10 rounded-xl p-6">
        <h3 className="font-medium text-slate mb-4">Top-performing lessons</h3>
        <div className="space-y-4">
          {adminAnalytics.topLessons.map((l, i) =>
          <div key={l.title} className="flex items-center gap-4">
              <span className="text-xs text-slate/40 font-mono w-5">
                {(i + 1).toString().padStart(2, '0')}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-sm text-slate truncate pr-2">
                    {l.title}
                  </span>
                  <span className="text-xs text-slate/55">
                    {l.completions} completions · {l.rating}% positive
                  </span>
                </div>
                <div className="h-1.5 bg-slate/5 rounded-full overflow-hidden">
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
            </div>
          )}
        </div>
      </div>
    </div>);

}