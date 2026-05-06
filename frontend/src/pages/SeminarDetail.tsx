import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/layout/PageTransition';
import { Button } from '../components/ui/Button';
import { seminars } from '../data/mockData';
import {
  CalendarIcon,
  MapPinIcon,
  UserIcon,
  ArrowLeftIcon,
  XIcon,
  CheckCircle2Icon,
  ClockIcon,
  LayersIcon } from
'lucide-react';
export function SeminarDetail() {
  const { id } = useParams();
  const seminar = seminars.find((s) => s.id === id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  if (!seminar) {
    return (
      <PageTransition>
        <div className="pt-40 text-center min-h-screen">
          <h1 className="text-2xl font-serif mb-4">Seminar not found</h1>
          <Link to="/seminars" className="text-sage hover:underline">
            Return to Seminars
          </Link>
        </div>
      </PageTransition>);

  }
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistered(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsRegistered(false);
    }, 2000);
  };
  return (
    <PageTransition>
      {/* Hero Image */}
      <div className="w-full h-[50vh] relative mt-24">
        <div className="absolute inset-0 bg-slate/40 z-10" />
        <img
          src={seminar.image}
          alt={seminar.title}
          className="w-full h-full object-cover" />
        
        <div className="absolute inset-0 z-20 flex items-end pb-12 px-6 max-w-5xl mx-auto w-full">
          <div>
            <Link
              to="/seminars"
              className="inline-flex items-center text-offwhite/80 hover:text-offwhite mb-6 transition-colors text-sm font-light">
              
              <ArrowLeftIcon size={16} className="mr-2" /> Back to Seminars
            </Link>
            <div className="inline-block bg-sage px-3 py-1 text-xs font-medium tracking-wider uppercase text-offwhite rounded-sm mb-4">
              {seminar.type}
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-offwhite">
              {seminar.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-2xl font-serif text-slate mb-4">
              About this seminar
            </h2>
            <p className="text-slate/70 font-light leading-relaxed text-lg">
              {seminar.description}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-slate mb-4">
              What you will learn
            </h2>
            <ul className="space-y-3">
              {seminar.highlights.map((item, i) =>
              <li
                key={i}
                className="flex items-start gap-3 text-slate/70 font-light leading-relaxed">
                
                  <CheckCircle2Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-sage"
                  strokeWidth={1.75} />
                  
                  <span>{item}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Sidebar / Registration Card */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-slate/10 p-8 rounded-sm sticky top-32 shadow-sm">
            <div className="text-3xl font-serif text-slate mb-6">
              ${seminar.price}
            </div>

            <div className="space-y-4 mb-8 text-slate/80 font-light">
              <div className="flex items-start gap-3">
                <CalendarIcon
                  size={20}
                  className="text-sage flex-shrink-0 mt-0.5" />
                
                <div>
                  <div className="font-medium text-slate">Dates</div>
                  <div>{seminar.date}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ClockIcon
                  size={20}
                  className="text-sage flex-shrink-0 mt-0.5" />
                
                <div>
                  <div className="font-medium text-slate">Duration</div>
                  <div>{seminar.duration}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <LayersIcon
                  size={20}
                  className="text-sage flex-shrink-0 mt-0.5" />
                
                <div>
                  <div className="font-medium text-slate">Format</div>
                  <div>{seminar.format}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPinIcon
                  size={20}
                  className="text-sage flex-shrink-0 mt-0.5" />
                
                <div>
                  <div className="font-medium text-slate">Location</div>
                  <div>{seminar.location}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <UserIcon
                  size={20}
                  className="text-sage flex-shrink-0 mt-0.5" />
                
                <div>
                  <div className="font-medium text-slate">Instructor</div>
                  <div>{seminar.instructor}</div>
                  <div className="text-sm text-slate/55">{seminar.instructorRole}</div>
                </div>
              </div>
              <p className="text-sm text-sage font-medium pt-1">
                {seminar.spotsAvailable} spots remaining
              </p>
            </div>

            <Button className="w-full" onClick={() => setIsModalOpen(true)}>
              Register Now
            </Button>
          </div>
        </div>
      </div>

      {/* Mock Payment Modal */}
      <AnimatePresence>
        {isModalOpen &&
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            className="absolute inset-0 bg-slate/80 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)} />
          
            <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 20
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 20
            }}
            className="relative bg-white w-full max-w-md p-8 rounded-sm shadow-xl z-10">
            
              <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate/50 hover:text-slate">
              
                <XIcon size={20} />
              </button>

              {isRegistered ?
            <div className="text-center py-8">
                  <CheckCircle2Icon
                size={48}
                className="text-sage mx-auto mb-4" />
              
                  <h3 className="text-2xl font-serif text-slate mb-2">
                    Payment Successful
                  </h3>
                  <p className="text-slate/70 font-light">
                    You are registered for {seminar.title}. Check your email for
                    details.
                  </p>
                </div> :

            <>
                  <h3 className="text-2xl font-serif text-slate mb-6">
                    Complete Registration
                  </h3>
                  <div className="mb-6 pb-6 border-b border-slate/10">
                    <div className="font-medium text-slate">
                      {seminar.title}
                    </div>
                    <div className="text-slate/70 text-sm mt-1">
                      Total: ${seminar.price}
                    </div>
                  </div>

                  <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate/70 mb-1">
                        Email
                      </label>
                      <input
                    required
                    type="email"
                    className="w-full p-2.5 border border-slate/20 rounded-sm focus:ring-2 focus:ring-sage focus:outline-none" />
                  
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate/70 mb-1">
                        Card Information
                      </label>
                      <div className="border border-slate/20 rounded-sm p-2.5 bg-slate/5 text-slate/50 text-sm flex items-center justify-between">
                        <span>•••• •••• •••• ••••</span>
                        <span>MM/YY CVC</span>
                      </div>
                      <p className="text-xs text-slate/40 mt-2">
                        This is a mock checkout. Any data works.
                      </p>
                    </div>
                    <Button type="submit" className="w-full mt-4">
                      Pay ${seminar.price}
                    </Button>
                  </form>
                </>
            }
            </motion.div>
          </div>
        }
      </AnimatePresence>
    </PageTransition>);

}