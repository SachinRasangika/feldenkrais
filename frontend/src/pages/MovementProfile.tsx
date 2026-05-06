import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/layout/PageTransition';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  SparklesIcon,
  CheckCircle2Icon,
  XCircleIcon,
  TargetIcon } from
'lucide-react';
import { getMovementType } from '../data/lessons';
const BODY_AREAS = [
{
  id: 'neck',
  label: 'Neck & Shoulders'
},
{
  id: 'back',
  label: 'Lower Back'
},
{
  id: 'hips',
  label: 'Hips & Pelvis'
},
{
  id: 'knees',
  label: 'Knees & Legs'
},
{
  id: 'wrists',
  label: 'Wrists & Arms'
},
{
  id: 'none',
  label: 'No specific area'
}];

const EXPERIENCE = [
{
  id: 'new',
  label: 'Brand new',
  desc: "I've never tried this before"
},
{
  id: 'curious',
  label: 'Curious',
  desc: "I've read about it or tried 1-2 classes"
},
{
  id: 'practicing',
  label: 'Practicing',
  desc: "I've practiced regularly for 6+ months"
},
{
  id: 'professional',
  label: 'Professional',
  desc: "I'm a movement / health practitioner"
}];

const GOALS = [
{
  id: 'relief',
  label: 'Pain relief',
  desc: 'Reduce chronic tension or discomfort'
},
{
  id: 'awareness',
  label: 'Awareness',
  desc: 'Understand my body more deeply'
},
{
  id: 'performance',
  label: 'Performance',
  desc: 'Move more efficiently as an athlete or artist'
},
{
  id: 'teach',
  label: 'Teach others',
  desc: 'Become a certified practitioner'
}];

const AVAILABILITY = [
{
  id: 'low',
  label: '15 min / week'
},
{
  id: 'med',
  label: '1-2 hrs / week'
},
{
  id: 'high',
  label: '3+ hrs / week'
},
{
  id: 'commit',
  label: 'Full program commitment'
}];

function getRecommendation(answers: {
  goal: string;
  availability: string;
  experience: string;
}) {
  if (answers.goal === 'teach' || answers.availability === 'commit') {
    return {
      key: 'training',
      title: 'Professional Training Program',
      reason:
      'Your goal and availability point toward a deep, structured journey. The 4-year certification path will give you the foundation to teach with confidence.',
      cta: 'Explore the program',
      path: '/training'
    };
  }
  if (answers.availability === 'low' || answers.experience === 'new') {
    return {
      key: 'classes',
      title: 'Weekly Online Classes',
      reason:
      'A gentle, consistent rhythm is the best place to start. Live weekly classes will build awareness without overwhelming your schedule.',
      cta: 'See the schedule',
      path: '/classes'
    };
  }
  return {
    key: 'seminars',
    title: 'Targeted Seminars & Workshops',
    reason:
    'You have a clear focus area and time to dive deep. A weekend intensive will give you immediate, measurable shifts.',
    cta: 'Browse seminars',
    path: '/seminars'
  };
}
export function MovementProfile() {
  const navigate = useNavigate();
  const { updateProfile } = useAuth();
  const [step, setStep] = useState(0);
  const [bodyAreas, setBodyAreas] = useState<string[]>([]);
  const [experience, setExperience] = useState('');
  const [goal, setGoal] = useState('');
  const [availability, setAvailability] = useState('');
  const [done, setDone] = useState(false);
  const totalSteps = 4;
  const progress = (step + 1) / totalSteps * 100;
  const recommendation = done ?
  getRecommendation({
    goal,
    availability,
    experience
  }) :
  null;
  const canAdvance = () => {
    if (step === 0) return bodyAreas.length > 0;
    if (step === 1) return experience !== '';
    if (step === 2) return goal !== '';
    if (step === 3) return availability !== '';
    return false;
  };
  const next = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      const rec = getRecommendation({
        goal,
        availability,
        experience
      });
      updateProfile({
        bodyAreas,
        experience,
        goal,
        availability,
        recommendation: rec.key
      });
      setDone(true);
    }
  };
  const toggleArea = (id: string) => {
    if (id === 'none') {
      setBodyAreas(['none']);
      return;
    }
    const filtered = bodyAreas.filter((a) => a !== 'none');
    setBodyAreas(
      filtered.includes(id) ?
      filtered.filter((a) => a !== id) :
      [...filtered, id]
    );
  };
  if (done && recommendation) {
    const movementType = getMovementType({
      goal,
      experience,
      availability,
      bodyAreas
    });
    return (
      <PageTransition>
        <div className="min-h-screen pt-32 pb-24 px-6">
          <div className="max-w-3xl mx-auto w-full">
            {/* Movement Type — diagnosis */}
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
                duration: 1,
                ease: 'easeOut'
              }}
              className="text-center mb-12">
              
              <div className="inline-flex items-center gap-2 text-sage text-xs uppercase tracking-widest mb-6">
                <SparklesIcon size={14} /> Your movement type
              </div>
              <h1 className="text-5xl md:text-6xl font-serif text-slate mb-6 leading-tight">
                {movementType.type}
              </h1>
              <p className="text-lg text-slate/70 font-light leading-relaxed max-w-xl mx-auto">
                {movementType.description}
              </p>
            </motion.div>

            {/* Focus / Avoid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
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
                  delay: 0.3
                }}
                className="bg-sage/5 border border-sage/20 p-7 rounded-sm">
                
                <div className="flex items-center gap-2 text-sage mb-4">
                  <TargetIcon size={18} />
                  <span className="text-xs uppercase tracking-widest font-medium">
                    Focus on
                  </span>
                </div>
                <ul className="space-y-3">
                  {movementType.focus.map((item, i) =>
                  <li
                    key={i}
                    className="flex items-start gap-2 text-slate/80 font-light text-sm">
                    
                      <CheckCircle2Icon
                      size={14}
                      className="text-sage flex-shrink-0 mt-1" />
                    
                      <span>{item}</span>
                    </li>
                  )}
                </ul>
              </motion.div>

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
                  delay: 0.4
                }}
                className="bg-clay/5 border border-clay/20 p-7 rounded-sm">
                
                <div className="flex items-center gap-2 text-clay mb-4">
                  <XCircleIcon size={18} />
                  <span className="text-xs uppercase tracking-widest font-medium">
                    What to avoid
                  </span>
                </div>
                <ul className="space-y-3">
                  {movementType.avoid.map((item, i) =>
                  <li
                    key={i}
                    className="flex items-start gap-2 text-slate/80 font-light text-sm">
                    
                      <span className="text-clay flex-shrink-0 mt-1">·</span>
                      <span>{item}</span>
                    </li>
                  )}
                </ul>
              </motion.div>
            </div>

            {/* Recommended path */}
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
                delay: 0.5
              }}
              className="bg-slate text-offwhite rounded-sm p-8 mb-6">
              
              <div className="text-xs uppercase tracking-widest text-sage-light mb-3">
                Recommended path
              </div>
              <h3 className="font-serif text-2xl mb-3">
                {recommendation.title}
              </h3>
              <p className="text-offwhite/75 font-light leading-relaxed mb-6">
                {recommendation.reason}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => navigate(recommendation.path)}
                  className="bg-sage hover:bg-sage-light flex-1">
                  
                  {recommendation.cta}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate('/login')}
                  className="border-offwhite/30 text-offwhite hover:bg-offwhite hover:text-slate flex-1">
                  
                  Save my profile
                </Button>
              </div>
            </motion.div>

            <button
              onClick={() => {
                setDone(false);
                setStep(0);
              }}
              className="block mx-auto text-sm text-slate/50 hover:text-slate transition-colors">
              
              Retake the assessment
            </button>
          </div>
        </div>
      </PageTransition>);

  }
  return (
    <PageTransition>
      <div className="min-h-screen pt-32 pb-24 px-6 flex items-center">
        <div className="max-w-2xl mx-auto w-full">
          {/* Progress */}
          <div className="mb-12">
            <div className="flex justify-between text-xs uppercase tracking-widest text-slate/50 mb-3">
              <span>Find your starting point</span>
              <span>
                {step + 1} of {totalSteps}
              </span>
            </div>
            <div className="h-1 bg-slate/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-sage"
                initial={{
                  width: 0
                }}
                animate={{
                  width: `${progress}%`
                }}
                transition={{
                  duration: 0.6,
                  ease: 'easeOut'
                }} />
              
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -10
              }}
              transition={{
                duration: 0.5,
                ease: 'easeOut'
              }}>
              
              {step === 0 &&
              <>
                  <h2 className="text-3xl md:text-4xl font-serif text-slate mb-3">
                    Where does your body hold tension?
                  </h2>
                  <p className="text-slate/60 font-light mb-10">
                    Select all that apply.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {BODY_AREAS.map((area) =>
                  <button
                    key={area.id}
                    onClick={() => toggleArea(area.id)}
                    className={`p-5 text-left rounded-sm border transition-all duration-300 ${bodyAreas.includes(area.id) ? 'border-sage bg-sage/5 text-slate' : 'border-slate/15 hover:border-slate/40 text-slate/80'}`}>
                    
                        <span className="font-medium">{area.label}</span>
                      </button>
                  )}
                  </div>
                </>
              }

              {step === 1 &&
              <>
                  <h2 className="text-3xl md:text-4xl font-serif text-slate mb-3">
                    How familiar are you with somatic practice?
                  </h2>
                  <p className="text-slate/60 font-light mb-10">
                    Choose the closest match.
                  </p>
                  <div className="space-y-3">
                    {EXPERIENCE.map((opt) =>
                  <button
                    key={opt.id}
                    onClick={() => setExperience(opt.id)}
                    className={`w-full p-5 text-left rounded-sm border transition-all duration-300 ${experience === opt.id ? 'border-sage bg-sage/5' : 'border-slate/15 hover:border-slate/40'}`}>
                    
                        <div className="font-medium text-slate mb-1">
                          {opt.label}
                        </div>
                        <div className="text-sm text-slate/60 font-light">
                          {opt.desc}
                        </div>
                      </button>
                  )}
                  </div>
                </>
              }

              {step === 2 &&
              <>
                  <h2 className="text-3xl md:text-4xl font-serif text-slate mb-3">
                    What are you hoping to achieve?
                  </h2>
                  <p className="text-slate/60 font-light mb-10">
                    This shapes your recommended path.
                  </p>
                  <div className="space-y-3">
                    {GOALS.map((opt) =>
                  <button
                    key={opt.id}
                    onClick={() => setGoal(opt.id)}
                    className={`w-full p-5 text-left rounded-sm border transition-all duration-300 ${goal === opt.id ? 'border-sage bg-sage/5' : 'border-slate/15 hover:border-slate/40'}`}>
                    
                        <div className="font-medium text-slate mb-1">
                          {opt.label}
                        </div>
                        <div className="text-sm text-slate/60 font-light">
                          {opt.desc}
                        </div>
                      </button>
                  )}
                  </div>
                </>
              }

              {step === 3 &&
              <>
                  <h2 className="text-3xl md:text-4xl font-serif text-slate mb-3">
                    How much time can you give to practice?
                  </h2>
                  <p className="text-slate/60 font-light mb-10">
                    Be honest — consistency beats intensity.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {AVAILABILITY.map((opt) =>
                  <button
                    key={opt.id}
                    onClick={() => setAvailability(opt.id)}
                    className={`p-5 text-left rounded-sm border transition-all duration-300 ${availability === opt.id ? 'border-sage bg-sage/5 text-slate' : 'border-slate/15 hover:border-slate/40 text-slate/80'}`}>
                    
                        <span className="font-medium">{opt.label}</span>
                      </button>
                  )}
                  </div>
                </>
              }
            </motion.div>
          </AnimatePresence>

          {/* Nav */}
          <div className="flex justify-between items-center mt-12">
            <button
              onClick={() => step > 0 ? setStep(step - 1) : navigate('/')}
              className="flex items-center gap-2 text-slate/60 hover:text-slate transition-colors text-sm">
              
              <ArrowLeftIcon size={16} /> {step > 0 ? 'Back' : 'Cancel'}
            </button>
            <Button onClick={next} disabled={!canAdvance()}>
              {step === totalSteps - 1 ? 'See my path' : 'Continue'}
              <ArrowRightIcon size={16} className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>);

}