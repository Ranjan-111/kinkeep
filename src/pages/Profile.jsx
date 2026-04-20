import React from 'react';
import { User, Settings, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { currentUser } = useAuth();
  
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
        <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0 border border-blue-100 shadow-sm">
          <User size={40} />
        </div>
        <div className="pt-2">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-1">Family Protocol Manager</h2>
          <p className="text-slate-500 font-medium text-lg">{currentUser?.email}</p>
          <span className="inline-block mt-4 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-bold border border-green-100">
            Active Caregiver
          </span>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
           <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2"><Settings className="text-slate-400" /> Preferences</h3>
           <p className="text-slate-500 leading-relaxed font-medium">Notification and Display settings are accessible here. Emergency push-notifications are toggled on by default for medication misses.</p>
        </div>
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
           <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2"><Info className="text-slate-400" /> Account Info</h3>
           <p className="text-slate-500 leading-relaxed font-medium">KinKeep synchronizes via your registered cloud plan. Currently hosted on the Standard Tier.</p>
        </div>
      </div>
    </div>
  );
}
