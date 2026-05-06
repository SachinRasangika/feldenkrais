import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  CheckIcon,
  UserIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  FileTextIcon,
  CalendarIcon } from
'lucide-react';
export function AccountProfile() {
  const { user, updateAccount } = useAuth();
  if (!user) return null;
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.account?.bio || '');
  const [location, setLocation] = useState(user.account?.location || '');
  const [phone, setPhone] = useState(user.account?.phone || '');
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    updateAccount({
      name,
      account: {
        bio,
        location,
        phone
      }
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <p className="text-xs text-slate/50 uppercase tracking-widest mb-1">
          Account
        </p>
        <h1 className="text-2xl md:text-3xl font-serif text-slate">
          Profile settings
        </h1>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {/* Avatar + identity */}
        <div className="bg-white border border-slate/10 rounded-xl p-6">
          <h3 className="font-medium text-slate text-sm mb-5">Identity</h3>
          <div className="flex items-center gap-5 mb-6">
            <div className="w-20 h-20 rounded-full bg-sage/15 text-sage flex items-center justify-center text-2xl font-serif flex-shrink-0">
              {name.charAt(0).toUpperCase()}
            </div>
            <div>
              <button
                type="button"
                className="text-xs px-3 py-1.5 rounded-lg border border-slate/15 hover:bg-slate/5 transition-colors">
                
                Change photo
              </button>
              <p className="text-[11px] text-slate/45 mt-1.5">
                JPG or PNG · max 2MB
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Full name" icon={UserIcon}>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputCls}
                required />
              
            </Field>
            <Field label="Email" icon={MailIcon}>
              <input
                value={user.email}
                disabled
                className={`${inputCls} bg-slate/[0.03] text-slate/55 cursor-not-allowed`} />
              
            </Field>
          </div>
        </div>

        {/* About */}
        <div className="bg-white border border-slate/10 rounded-xl p-6">
          <h3 className="font-medium text-slate text-sm mb-5">About you</h3>
          <Field label="Bio" icon={FileTextIcon}>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              placeholder="Tell us about your practice — what brought you here?"
              className={`${inputCls} resize-none`} />
            
          </Field>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <Field label="Location" icon={MapPinIcon}>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, Country"
                className={inputCls} />
              
            </Field>
            <Field label="Phone" icon={PhoneIcon}>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Optional"
                className={inputCls} />
              
            </Field>
          </div>
        </div>

        {/* Membership */}
        <div className="bg-white border border-slate/10 rounded-xl p-6">
          <h3 className="font-medium text-slate text-sm mb-5">Membership</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-xs text-slate/50 uppercase tracking-widest mb-1">
                Member since
              </div>
              <div className="flex items-center gap-2 text-slate">
                <CalendarIcon size={14} className="text-slate/40" />
                {user.account?.joinedAt ?
                new Date(user.account.joinedAt).toLocaleDateString(
                  undefined,
                  {
                    month: 'long',
                    year: 'numeric'
                  }
                ) :
                '—'}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate/50 uppercase tracking-widest mb-1">
                Active programs
              </div>
              <div className="text-slate">
                {user.subscribedPrograms.length} enrolled
              </div>
            </div>
          </div>
        </div>

        {/* Save */}
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs text-slate/50">
            Changes are saved to your account locally.
          </p>
          <div className="flex items-center gap-3">
            {saved &&
            <motion.span
              initial={{
                opacity: 0,
                x: 10
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              className="text-xs text-sage flex items-center gap-1">
              
                <CheckIcon size={12} /> Saved
              </motion.span>
            }
            <button
              type="submit"
              disabled={saving}
              className="bg-slate text-offwhite px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate/90 transition-colors disabled:opacity-60">
              
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </div>
      </form>
    </div>);

}
const inputCls =
'w-full px-3 py-2 border border-slate/15 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage';
function Field({
  label,
  icon: Icon,
  children




}: {label: string;icon: any;children: React.ReactNode;}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-slate/55 mb-1.5 flex items-center gap-1.5">
        <Icon size={11} /> {label}
      </label>
      {children}
    </div>);

}