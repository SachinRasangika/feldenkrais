import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/layout/PageTransition';
import { Button } from '../components/ui/Button';
import { curriculum } from '../data/mockData';
import {
  MapPinIcon,
  CalendarIcon,
  AwardIcon,
  CheckCircle2Icon,
  ShieldCheckIcon,
  MailIcon,
  AlertCircleIcon } from
'lucide-react';
import {
  Section,
  Container,
  Hero,
  SectionTitle,
  PillBadge,
  IMAGES } from
'../components/ui/design-system';
interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  profession?: string;
  experience?: string;
  cohort?: string;
  consent?: string;
}
export function Training() {
  const [formStep, setFormStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [data, setData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    profession: '',
    experience: '',
    cohort: '',
    consent: false
  });
  const update = (k: string, v: any) => {
    setData((d) => ({
      ...d,
      [k]: v
    }));
    setErrors((e) => ({
      ...e,
      [k]: undefined
    }));
  };
  const validateStep = (step: number) => {
    const e: FormErrors = {};
    if (step === 1) {
      if (!data.firstName.trim()) e.firstName = 'Required';
      if (!data.lastName.trim()) e.lastName = 'Required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      e.email = 'Enter a valid email';
    }
    if (step === 2) {
      if (!data.profession.trim()) e.profession = 'Required';
      if (data.experience.trim().length < 10)
      e.experience = 'Please share a bit more (10+ characters)';
    }
    if (step === 3) {
      if (!data.cohort) e.cohort = 'Please select a cohort';
      if (!data.consent) e.consent = 'You must acknowledge the commitment';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const handleNext = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validateStep(formStep)) return;
    if (formStep < 3) {
      setFormStep(formStep + 1);
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };
  const inputClass = (err?: string) =>
  `w-full p-3 md:p-4 text-base md:text-lg border-b-2 bg-transparent focus:outline-none transition-colors ${err ? 'border-red-400 text-red-900' : 'border-slate/20 focus:border-sage text-slate'}`;
  return (
    <PageTransition>
      {/* 1. HERO — centered + image band (same layout as Seminars, Method, etc.) */}
      <Hero
        variant="centered"
        image={IMAGES.training}
        badge={
        <PillBadge tone="sage" dot>
            Now enrolling — 2026 cohort
          </PillBadge>
        }
        eyebrow="Professional certification"
        title={
        <span>
            Master the <em className="italic text-sage">art</em> of movement.
          </span>
        }
        subtitle="A 4-year journey to become a certified practitioner. Deepen your own somatic awareness while learning to facilitate profound change in others." />
      

      {/* 2. CURRICULUM */}
      <Section tone="light">
        <Container size="wide">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
              <SectionTitle
                eyebrow="The Journey"
                title={
                <span>
                    Curriculum <em className="italic text-clay">Overview.</em>
                  </span>
                } />
              
              <p className="text-xl md:text-2xl text-slate/70 font-light leading-relaxed">
                Our curriculum is designed to progressively build your
                understanding of human movement, starting with yourself and
                expanding to others.
              </p>
            </div>
            <div className="lg:col-span-8 space-y-16 md:space-y-24 mt-12 lg:mt-0">
              {curriculum.map((item, i) =>
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  y: 30
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true,
                  margin: '-50px'
                }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.1,
                  ease: 'easeOut'
                }}
                className="relative pl-6 md:pl-0 md:grid md:grid-cols-12 gap-6 md:gap-8 items-start group">
                
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-slate/10 md:hidden" />
                  <div className="absolute left-[-5px] top-2 w-3 h-3 rounded-full bg-sage md:hidden" />

                  <div className="md:col-span-3 mb-3 md:mb-0">
                    <span className="text-4xl md:text-5xl font-serif text-sage/30 group-hover:text-sage transition-colors duration-500 block">
                      0{i + 1}
                    </span>
                    <span className="text-[11px] md:text-sm uppercase tracking-widest text-slate/50 font-medium mt-1 md:mt-2 block">
                      {item.year}
                    </span>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="text-2xl md:text-4xl font-serif text-slate mb-4 md:mb-6 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-lg md:text-xl text-slate/70 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. COHORTS */}
      <Section tone="cream">
        <Container size="wide">
          <SectionTitle eyebrow="Enrollment" title="Upcoming Cohorts" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12 md:mt-20">
            {[
            {
              city: 'Madrid, Spain',
              date: 'Starts Sep 2026',
              format: 'In-Person + Online'
            },
            {
              city: 'Santiago, Chile',
              date: 'Starts Nov 2026',
              format: 'In-Person Intensive'
            },
            {
              city: 'Global Online',
              date: 'Starts Jan 2027',
              format: '100% Online'
            }].
            map((loc, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: 30
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true,
                margin: '-50px'
              }}
              transition={{
                duration: 0.8,
                delay: i * 0.1,
                ease: 'easeOut'
              }}
              className="bg-white p-8 md:p-12 rounded-2xl md:rounded-3xl border border-slate/10 hover:shadow-2xl transition-all duration-500 group">
              
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-sage/10 text-sage flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform duration-500">
                  <MapPinIcon
                  size={24}
                  strokeWidth={1.5}
                  className="md:w-8 md:h-8" />
                
                </div>
                <h4 className="text-2xl md:text-3xl font-serif text-slate mb-3 md:mb-4">
                  {loc.city}
                </h4>
                <div className="flex items-center gap-2 md:gap-3 text-slate/60 mb-5 md:mb-6 text-base md:text-lg font-light">
                  <CalendarIcon size={18} className="md:w-5 md:h-5" />
                  <span>{loc.date}</span>
                </div>
                <div className="inline-block px-3 py-1.5 md:px-4 md:py-2 bg-slate text-offwhite text-xs md:text-sm font-medium rounded-full uppercase tracking-wider">
                  {loc.format}
                </div>
              </motion.div>
            )}
          </div>
        </Container>
      </Section>

      {/* 4. ACCREDITATION */}
      <Section tone="warm" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000')] opacity-10 mix-blend-overlay bg-cover bg-center" />
        <Container size="tight" className="relative z-10 text-center">
          <AwardIcon
            className="mx-auto mb-6 md:mb-8 h-12 w-12 md:h-16 md:w-16 text-offwhite"
            strokeWidth={1} />
          
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6 md:mb-8">
            Internationally Accredited
          </h3>
          <p className="text-lg md:text-xl text-offwhite/90 font-light leading-relaxed">
            Our training programs meet the rigorous standards of international
            governing bodies. Upon graduation, you will be certified to practice
            anywhere in the world.
          </p>
        </Container>
      </Section>

      {/* 5. APPLICATION FORM */}
      <Section tone="light" id="apply">
        <Container size="wide">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <SectionTitle
                eyebrow="Apply"
                title={
                <span>
                    Begin your <em className="italic text-sage">journey.</em>
                  </span>
                } />
              
              <div className="space-y-8 md:space-y-12">
                {[
                {
                  step: '01',
                  title: 'Application',
                  desc: 'Reviewed within 3-5 business days.'
                },
                {
                  step: '02',
                  title: 'Conversation',
                  desc: 'A 30-min call to ensure mutual fit.'
                },
                {
                  step: '03',
                  title: 'Enrollment',
                  desc: 'Discuss tuition and secure your spot.'
                }].
                map((s) =>
                <div key={s.step} className="flex gap-4 md:gap-6">
                    <div className="text-2xl md:text-3xl font-serif text-sage/40">
                      {s.step}
                    </div>
                    <div>
                      <div className="text-lg md:text-xl font-serif text-slate mb-1 md:mb-2">
                        {s.title}
                      </div>
                      <p className="text-slate/60 font-light text-base md:text-lg">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-start md:items-center gap-3 mt-10 md:mt-12 text-slate/60 bg-slate/5 p-5 md:p-6 rounded-2xl">
                <ShieldCheckIcon
                  size={20}
                  className="text-sage shrink-0 mt-0.5 md:mt-0" />
                
                <span className="font-light text-sm md:text-base">
                  No payment required to apply. Your information stays private.
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white p-6 sm:p-10 md:p-16 rounded-2xl md:rounded-3xl shadow-xl border border-slate/5">
                {isSubmitted ?
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.95
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1
                  }}
                  className="text-center py-12 md:py-20">
                  
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-sage/10 text-sage rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8">
                      <CheckCircle2Icon
                      size={40}
                      strokeWidth={1.5}
                      className="md:w-12 md:h-12" />
                    
                    </div>
                    <h3 className="text-3xl md:text-4xl font-serif text-slate mb-4 md:mb-6">
                      Application Received
                    </h3>
                    <p className="text-lg md:text-xl text-slate/70 font-light max-w-md mx-auto mb-8 md:mb-10 leading-relaxed">
                      Thank you, {data.firstName}. Our admissions team will
                      review your application and reach out at{' '}
                      <span className="text-slate font-medium">
                        {data.email}
                      </span>{' '}
                      within 3-5 business days.
                    </p>
                    <div className="inline-flex items-center gap-2 md:gap-3 text-slate/60 bg-slate/5 px-4 py-2 md:px-6 md:py-3 rounded-full font-medium text-sm md:text-base">
                      <MailIcon size={16} className="text-sage md:w-5 md:h-5" />
                      Check your inbox for confirmation
                    </div>
                  </motion.div> :

                <form onSubmit={handleNext} noValidate>
                    <div className="flex gap-2 md:gap-3 mb-10 md:mb-16">
                      {[1, 2, 3].map((s) =>
                    <div
                      key={s}
                      className={`h-1.5 md:h-2 flex-1 rounded-full transition-colors duration-500 ${s <= formStep ? 'bg-sage' : 'bg-slate/10'}`} />

                    )}
                    </div>

                    <AnimatePresence mode="wait">
                      {formStep === 1 &&
                    <motion.div
                      key="s1"
                      initial={{
                        opacity: 0,
                        x: 20
                      }}
                      animate={{
                        opacity: 1,
                        x: 0
                      }}
                      exit={{
                        opacity: 0,
                        x: -20
                      }}
                      className="space-y-8 md:space-y-10">
                      
                          <h4 className="text-2xl md:text-3xl font-serif text-slate mb-6 md:mb-8">
                            Personal Details
                          </h4>
                          <div className="grid sm:grid-cols-2 gap-8 md:gap-10">
                            <div>
                              <label className="block text-xs md:text-sm font-medium text-slate/50 uppercase tracking-widest mb-1 md:mb-2">
                                First Name
                              </label>
                              <input
                            type="text"
                            value={data.firstName}
                            onChange={(e) =>
                            update('firstName', e.target.value)
                            }
                            className={inputClass(errors.firstName)} />
                          
                              {errors.firstName &&
                          <p className="text-xs md:text-sm text-red-500 mt-1 md:mt-2 flex items-center gap-1">
                                  <AlertCircleIcon
                              size={12}
                              className="md:w-3.5 md:h-3.5" />
                            
                                  {errors.firstName}
                                </p>
                          }
                            </div>
                            <div>
                              <label className="block text-xs md:text-sm font-medium text-slate/50 uppercase tracking-widest mb-1 md:mb-2">
                                Last Name
                              </label>
                              <input
                            type="text"
                            value={data.lastName}
                            onChange={(e) =>
                            update('lastName', e.target.value)
                            }
                            className={inputClass(errors.lastName)} />
                          
                              {errors.lastName &&
                          <p className="text-xs md:text-sm text-red-500 mt-1 md:mt-2 flex items-center gap-1">
                                  <AlertCircleIcon
                              size={12}
                              className="md:w-3.5 md:h-3.5" />
                            
                                  {errors.lastName}
                                </p>
                          }
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs md:text-sm font-medium text-slate/50 uppercase tracking-widest mb-1 md:mb-2">
                              Email Address
                            </label>
                            <input
                          type="email"
                          value={data.email}
                          onChange={(e) => update('email', e.target.value)}
                          className={inputClass(errors.email)} />
                        
                            {errors.email &&
                        <p className="text-xs md:text-sm text-red-500 mt-1 md:mt-2 flex items-center gap-1">
                                <AlertCircleIcon
                            size={12}
                            className="md:w-3.5 md:h-3.5" />
                          
                                {errors.email}
                              </p>
                        }
                          </div>
                        </motion.div>
                    }

                      {formStep === 2 &&
                    <motion.div
                      key="s2"
                      initial={{
                        opacity: 0,
                        x: 20
                      }}
                      animate={{
                        opacity: 1,
                        x: 0
                      }}
                      exit={{
                        opacity: 0,
                        x: -20
                      }}
                      className="space-y-8 md:space-y-10">
                      
                          <h4 className="text-2xl md:text-3xl font-serif text-slate mb-6 md:mb-8">
                            Background
                          </h4>
                          <div>
                            <label className="block text-xs md:text-sm font-medium text-slate/50 uppercase tracking-widest mb-1 md:mb-2">
                              Current Profession
                            </label>
                            <input
                          type="text"
                          value={data.profession}
                          onChange={(e) =>
                          update('profession', e.target.value)
                          }
                          className={inputClass(errors.profession)} />
                        
                            {errors.profession &&
                        <p className="text-xs md:text-sm text-red-500 mt-1 md:mt-2 flex items-center gap-1">
                                <AlertCircleIcon
                            size={12}
                            className="md:w-3.5 md:h-3.5" />
                          
                                {errors.profession}
                              </p>
                        }
                          </div>
                          <div>
                            <label className="block text-xs md:text-sm font-medium text-slate/50 uppercase tracking-widest mb-1 md:mb-2">
                              Previous somatic experience?
                            </label>
                            <textarea
                          rows={4}
                          value={data.experience}
                          onChange={(e) =>
                          update('experience', e.target.value)
                          }
                          className={inputClass(errors.experience)} />
                        
                            {errors.experience &&
                        <p className="text-xs md:text-sm text-red-500 mt-1 md:mt-2 flex items-center gap-1">
                                <AlertCircleIcon
                            size={12}
                            className="md:w-3.5 md:h-3.5" />
                          
                                {errors.experience}
                              </p>
                        }
                          </div>
                        </motion.div>
                    }

                      {formStep === 3 &&
                    <motion.div
                      key="s3"
                      initial={{
                        opacity: 0,
                        x: 20
                      }}
                      animate={{
                        opacity: 1,
                        x: 0
                      }}
                      exit={{
                        opacity: 0,
                        x: -20
                      }}
                      className="space-y-8 md:space-y-10">
                      
                          <h4 className="text-2xl md:text-3xl font-serif text-slate mb-6 md:mb-8">
                            Cohort Selection
                          </h4>
                          <div>
                            <label className="block text-xs md:text-sm font-medium text-slate/50 uppercase tracking-widest mb-1 md:mb-2">
                              Preferred Location
                            </label>
                            <select
                          value={data.cohort}
                          onChange={(e) => update('cohort', e.target.value)}
                          className={`${inputClass(errors.cohort)} bg-transparent appearance-none`}>
                          
                              <option value="">Select a cohort...</option>
                              <option value="madrid">
                                Madrid, Spain (Sep 2026)
                              </option>
                              <option value="santiago">
                                Santiago, Chile (Nov 2026)
                              </option>
                              <option value="online">
                                Global Online (Jan 2027)
                              </option>
                            </select>
                            {errors.cohort &&
                        <p className="text-xs md:text-sm text-red-500 mt-1 md:mt-2 flex items-center gap-1">
                                <AlertCircleIcon
                            size={12}
                            className="md:w-3.5 md:h-3.5" />
                          
                                {errors.cohort}
                              </p>
                        }
                          </div>
                          <div className="pt-6 md:pt-8">
                            <label className="flex items-start gap-3 md:gap-4 cursor-pointer group">
                              <div className="relative flex items-start justify-center mt-1">
                                <input
                              type="checkbox"
                              checked={data.consent}
                              onChange={(e) =>
                              update('consent', e.target.checked)
                              }
                              className="peer sr-only" />
                            
                                <div className="w-5 h-5 md:w-6 md:h-6 border-2 border-slate/30 rounded-md peer-checked:bg-sage peer-checked:border-sage transition-colors flex items-center justify-center">
                                  <CheckCircle2Icon
                                size={14}
                                className="text-white opacity-0 peer-checked:opacity-100 transition-opacity md:w-4 md:h-4" />
                              
                                </div>
                              </div>
                              <span className="text-base md:text-lg text-slate/70 font-light group-hover:text-slate transition-colors">
                                I understand this is an application for a 4-year
                                professional program and requires significant
                                time commitment.
                              </span>
                            </label>
                            {errors.consent &&
                        <p className="text-xs md:text-sm text-red-500 mt-3 md:mt-4 flex items-center gap-1">
                                <AlertCircleIcon
                            size={12}
                            className="md:w-3.5 md:h-3.5" />
                          
                                {errors.consent}
                              </p>
                        }
                          </div>
                        </motion.div>
                    }
                    </AnimatePresence>

                    <div className="mt-12 md:mt-16 flex justify-between items-center pt-6 md:pt-8 border-t border-slate/10">
                      {formStep > 1 ?
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setFormStep(formStep - 1)}
                      className="text-base md:text-lg px-6 md:px-8 py-3 md:py-4">
                      
                          Back
                        </Button> :

                    <div />
                    }
                      <Button
                      type="submit"
                      disabled={isSubmitting}
                      size="lg"
                      className="text-base md:text-lg px-8 md:px-10 py-3 md:py-4 bg-slate text-offwhite hover:bg-sage">
                      
                        {isSubmitting ?
                      'Submitting…' :
                      formStep === 3 ?
                      'Submit Application' :
                      'Continue'}
                      </Button>
                    </div>
                  </form>
                }
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </PageTransition>);

}