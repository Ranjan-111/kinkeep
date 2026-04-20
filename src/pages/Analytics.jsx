import React from 'react';
import { BarChart3, TrendingUp, PieChart } from 'lucide-react';

export default function Analytics() {
  return (
     <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
       <div className="flex items-center gap-3 mb-8 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center border border-purple-100">
            <BarChart3 size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-slate-800">Health Analytics</h2>
            <p className="text-slate-500 font-medium">Comprehensive view of historical physical adherence.</p>
          </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
         <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col items-center justify-center min-h-[350px] gap-4">
           <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-2 border border-slate-100">
             <TrendingUp size={36} className="text-slate-300" />
           </div>
           <h3 className="text-xl font-bold text-slate-700">Historical Trends</h3>
           <p className="text-slate-400 font-medium max-w-xs text-center">Chart library instantiation deferred until data stream connects.</p>
         </div>
         <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col items-center justify-center min-h-[350px] gap-4">
           <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-2 border border-slate-100">
             <PieChart size={36} className="text-slate-300" />
           </div>
           <h3 className="text-xl font-bold text-slate-700">Adherence Ratio</h3>
           <p className="text-slate-400 font-medium max-w-xs text-center">Medication compliance pie chart awaiting processing cycle.</p>
         </div>
      </div>
     </div>
  );
}
