import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Shield, Users, Activity } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100">
      <nav className="bg-white px-8 py-4 flex items-center justify-between border-b border-slate-200">
        <div className="flex items-center gap-2">
          <HeartPulse className="text-blue-600 w-8 h-8" />
          <span className="text-xl font-bold text-slate-800 tracking-tight">KinKeep</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/auth" className="text-slate-600 font-medium hover:text-blue-600 transition-colors">Log in</Link>
          <Link to="/auth" className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm">Get Started</Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-800 tracking-tight mb-8 leading-tight">
            Fragmented care for aging parents. <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Solved.</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            A shared family dashboard to coordinate care, track medications, and maintain a secure vault for medical documents. Turn stressful phone calls into a shared, actionable plan.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/auth" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all transform hover:-translate-y-1">Start for Free</Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 group-hover:bg-blue-100 transition-all">
              <Activity size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Centralized Health Log</h3>
            <p className="text-slate-600 leading-relaxed">One person logs the blood pressure or medicine, and everyone's app updates instantly.</p>
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 group-hover:bg-indigo-100 transition-all">
              <Shield size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Digital Vault</h3>
            <p className="text-slate-600 leading-relaxed">All prescriptions are uploaded to one spot so anyone can show them to a doctor.</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 group-hover:bg-blue-100 transition-all">
              <Users size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Family Sync</h3>
            <p className="text-slate-600 leading-relaxed">Seamless coordination between siblings living in different cities. No more "Did Mom take her pills?"</p>
          </div>
        </div>
      </main>
    </div>
  );
}
