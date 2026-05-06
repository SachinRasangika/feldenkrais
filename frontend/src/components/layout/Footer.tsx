import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, MailIcon } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-slate text-offwhite pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-2xl mb-6">Feldenkrais Institute</h3>
            <p className="text-offwhite/70 max-w-md font-light leading-relaxed mb-8">
              A global educational platform dedicated to bodily awareness,
              neuroplasticity, and fluid movement. Transform your life through
              mindful practice.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-offwhite/20 flex items-center justify-center hover:bg-offwhite/10 transition-colors cursor-pointer">
                <MailIcon size={18} />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-6 tracking-wider text-sm uppercase text-sage-light">
              Explore
            </h4>
            <ul className="space-y-4 text-offwhite/80 font-light">
              <li>
                <Link
                  to="/method"
                  className="hover:text-offwhite transition-colors">
                  
                  The Method
                </Link>
              </li>
              <li>
                <Link
                  to="/training"
                  className="hover:text-offwhite transition-colors">
                  
                  Professional Training
                </Link>
              </li>
              <li>
                <Link
                  to="/seminars"
                  className="hover:text-offwhite transition-colors">
                  
                  Seminars
                </Link>
              </li>
              <li>
                <Link
                  to="/classes"
                  className="hover:text-offwhite transition-colors">
                  
                  Online Classes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-6 tracking-wider text-sm uppercase text-sage-light">
              Institute
            </h4>
            <ul className="space-y-4 text-offwhite/80 font-light">
              <li>
                <Link
                  to="/faculty"
                  className="hover:text-offwhite transition-colors">
                  
                  Faculty
                </Link>
              </li>
              <li>
                <Link
                  to="/resources"
                  className="hover:text-offwhite transition-colors">
                  
                  Resources
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-offwhite transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-offwhite transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-offwhite/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-offwhite/50 font-light">
          <p>
            &copy; {new Date().getFullYear()} Feldenkrais Institute. All rights
            reserved.
          </p>
          <p className="mt-4 md:mt-0">Designed with Kinetic Flow</p>
        </div>
      </div>
    </footer>);

}