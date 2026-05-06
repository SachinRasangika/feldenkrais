import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarIcon, MapPinIcon, UserIcon } from 'lucide-react';
interface EventCardProps {
  id: string;
  title: string;
  type: string;
  date: string;
  location: string;
  instructor: string;
  price: number;
  image: string;
  description: string;
}
export function EventCard({
  id,
  title,
  type,
  date,
  location,
  instructor,
  price,
  image,
  description
}: EventCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true
      }}
      transition={{
        duration: 0.6,
        ease: 'easeOut'
      }}
      className="bg-white border border-slate/10 rounded-sm overflow-hidden group flex flex-col h-full">
      
      <div className="relative h-48 overflow-hidden">
        <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-medium tracking-wider uppercase text-slate rounded-sm">
          {type}
        </div>
        <div className="absolute inset-0 bg-slate/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out" />
        
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-serif text-slate mb-3 group-hover:text-sage transition-colors">
          {title}
        </h3>
        <p className="text-slate/70 font-light text-sm mb-6 line-clamp-2">
          {description}
        </p>

        <div className="space-y-2 mt-auto mb-6 text-sm text-slate/80 font-light">
          <div className="flex items-center gap-2">
            <CalendarIcon size={16} className="text-sage" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPinIcon size={16} className="text-sage" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <UserIcon size={16} className="text-sage" />
            <span>{instructor}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate/10 mt-auto">
          <span className="font-medium text-slate">${price}</span>
          <Link
            to={`/seminars/${id}`}
            className="text-sage hover:text-sage-light font-medium text-sm transition-colors">
            
            View Details →
          </Link>
        </div>
      </div>
    </motion.div>);

}