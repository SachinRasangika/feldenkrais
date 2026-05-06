import React from 'react';
export function AdminSettings() {
  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-serif text-slate mb-1">
          Settings
        </h1>
        <p className="text-sm text-slate/55">Organization preferences</p>
      </div>

      <div className="space-y-6">
        <div className="bg-white border border-slate/10 rounded-xl p-6">
          <h3 className="font-medium text-slate mb-4">Organization</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate/55 mb-2">
                Institute name
              </label>
              <input
                defaultValue="Feldenkrais Institute"
                className="w-full px-3 py-2 border border-slate/15 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage" />
              
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate/55 mb-2">
                Support email
              </label>
              <input
                defaultValue="hello@movementinstitute.com"
                className="w-full px-3 py-2 border border-slate/15 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage" />
              
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate/10 rounded-xl p-6">
          <h3 className="font-medium text-slate mb-4">Notifications</h3>
          <div className="space-y-3">
            {[
            {
              label: 'New user signups',
              desc: 'Email when someone creates an account'
            },
            {
              label: 'Application submissions',
              desc: 'Email when a training application is received'
            },
            {
              label: 'Weekly engagement digest',
              desc: 'A summary of activity each Monday'
            }].
            map((opt) =>
            <label
              key={opt.label}
              className="flex items-start gap-3 py-2 cursor-pointer">
              
                <input
                type="checkbox"
                defaultChecked
                className="mt-1 w-4 h-4 text-sage focus:ring-sage border-slate/30 rounded" />
              
                <div>
                  <div className="text-sm text-slate font-medium">
                    {opt.label}
                  </div>
                  <div className="text-xs text-slate/55">{opt.desc}</div>
                </div>
              </label>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <button className="bg-slate text-offwhite px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate/90 transition-colors">
            Save changes
          </button>
        </div>
      </div>
    </div>);

}