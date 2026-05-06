import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { programs } from '../data/lessons';
import {
  AwardIcon,
  DownloadIcon,
  ShareIcon,
  ArrowLeftIcon,
  CheckCircle2Icon } from
'lucide-react';
export function Certificate() {
  const { programId } = useParams();
  const { user, isProgramComplete } = useAuth();
  const program = programs.find((p) => p.id === programId);
  if (!user || !program) return <Navigate to="/app/programs" replace />;
  if (!isProgramComplete(program.id))
  return <Navigate to={`/app/programs/${program.id}`} replace />;
  const issueDate = new Date().toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const certId = `MI-${program.id.toUpperCase()}-${Math.abs(
    user.email.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  ).
  toString().
  padStart(6, '0')}`;
  return (
    <div className="max-w-4xl">
      <Link
        to="/app/programs"
        className="inline-flex items-center gap-1.5 text-xs text-slate/55 hover:text-slate mb-6 transition-colors">
        
        <ArrowLeftIcon size={12} /> Back to programs
      </Link>

      {/* Congrats banner */}
      <motion.div
        initial={{
          opacity: 0,
          y: 10
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="bg-sage/10 border border-sage/20 rounded-xl p-5 mb-6 flex items-center gap-4">
        
        <div className="w-10 h-10 rounded-full bg-sage text-offwhite flex items-center justify-center flex-shrink-0">
          <CheckCircle2Icon size={20} />
        </div>
        <div>
          <h3 className="font-medium text-slate text-sm">
            Congratulations, {user.name.split(' ')[0]}.
          </h3>
          <p className="text-xs text-slate/65">
            You've completed the {program.title} program.
          </p>
        </div>
      </motion.div>

      {/* Certificate */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.97
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 0.6,
          ease: 'easeOut'
        }}
        className="relative bg-gradient-to-br from-[#FCFCF9] to-[#F4F1EA] border border-clay/20 rounded-xl p-10 md:p-16 mb-6 overflow-hidden"
        style={{
          boxShadow: '0 30px 80px -30px rgba(194,168,120,0.25)'
        }}>
        
        {/* Decorative corners */}
        <div className="absolute top-6 left-6 w-16 h-16 border-l-2 border-t-2 border-clay/40" />
        <div className="absolute top-6 right-6 w-16 h-16 border-r-2 border-t-2 border-clay/40" />
        <div className="absolute bottom-6 left-6 w-16 h-16 border-l-2 border-b-2 border-clay/40" />
        <div className="absolute bottom-6 right-6 w-16 h-16 border-r-2 border-b-2 border-clay/40" />

        <div className="text-center relative">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-clay/10 text-clay mb-6">
            <AwardIcon size={28} />
          </div>

          <p className="text-xs uppercase tracking-[0.3em] text-clay mb-2">
            Certificate of Completion
          </p>
          <p className="text-sm text-slate/55 mb-8">
            Feldenkrais Institute · Awarded to
          </p>

          <h1 className="text-4xl md:text-5xl font-serif text-slate mb-3">
            {user.name}
          </h1>
          <div className="w-32 h-px bg-clay/30 mx-auto mb-8" />

          <p className="text-sm text-slate/65 mb-2">
            for the successful completion of
          </p>
          <h2 className="text-2xl md:text-3xl font-serif text-slate mb-2">
            {program.title}
          </h2>
          <p className="text-sm italic text-slate/55 mb-10">
            {program.tagline}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto pt-8 border-t border-clay/15">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-slate/45 mb-1">
                Issued
              </div>
              <div className="text-sm text-slate font-medium">{issueDate}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-slate/45 mb-1">
                Instructor
              </div>
              <div className="text-sm text-slate font-medium">
                {program.instructor}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-widest text-slate/45 mb-1">
                Certificate ID
              </div>
              <div className="text-sm text-slate font-mono">{certId}</div>
            </div>
          </div>

          <div className="mt-10 flex items-end justify-between max-w-md mx-auto">
            <div className="text-center flex-1">
              <div
                className="font-serif italic text-2xl text-slate/70 mb-1"
                style={{
                  fontFamily: 'cursive'
                }}>
                
                {program.instructor.
                split(' ').
                map((n) => n[0]).
                join('')}
              </div>
              <div className="border-t border-slate/30 pt-1 text-[10px] uppercase tracking-widest text-slate/50">
                Lead Instructor
              </div>
            </div>
            <div className="text-center flex-1">
              <div
                className="font-serif italic text-2xl text-slate/70 mb-1"
                style={{
                  fontFamily: 'cursive'
                }}>
                
                MI
              </div>
              <div className="border-t border-slate/30 pt-1 text-[10px] uppercase tracking-widest text-slate/50">
                Feldenkrais Institute
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 bg-slate text-offwhite px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate/90 transition-colors">
          
          <DownloadIcon size={14} /> Download PDF
        </button>
        <button className="inline-flex items-center gap-2 border border-slate/20 text-slate px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate/5 transition-colors">
          <ShareIcon size={14} /> Share to LinkedIn
        </button>
        <Link
          to="/app/programs"
          className="inline-flex items-center gap-2 border border-slate/20 text-slate px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate/5 transition-colors">
          
          Back to programs
        </Link>
      </div>
    </div>);

}