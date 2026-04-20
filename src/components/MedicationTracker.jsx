import React, { useState } from 'react';
import { Pill, Check, Plus, Trash2 } from 'lucide-react';

const MedicationTracker = React.memo(function MedicationTracker({ 
  meds, 
  loading, 
  progressPercentage, 
  completionText, 
  onAddMed, 
  onToggleTaken, 
  onDelete 
}) {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('Daily');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim() || !dosage.trim()) return;
    
    onAddMed({
      name: name.trim(),
      dosage: dosage.trim(),
      frequency,
      isTaken: false
    });
    
    setName('');
    setDosage('');
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 md:p-8">
       <div className="flex items-center justify-between mb-8">
         <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
              <Pill size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Medications</h2>
          </div>
          
          <div className="text-right">
            <div className="text-sm font-bold text-slate-500 mb-1">{completionText}</div>
            <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
               <div 
                 className="h-full bg-indigo-500 transition-all duration-500 ease-out"
                 style={{ width: `${progressPercentage}%` }}
               />
            </div>
          </div>
        </div>

        <form onSubmit={handleAdd} className="flex flex-col gap-3 mb-8 bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <input 
            type="text" 
            placeholder="Medication name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-white border border-slate-200 text-slate-800 font-medium rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
          <div className="flex flex-col sm:flex-row gap-3">
            <input 
              type="text" 
              placeholder="Dosage (e.g. 10mg)" 
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              className="flex-1 bg-white border border-slate-200 text-slate-800 font-medium rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="sm:w-40 bg-white border border-slate-200 text-slate-800 font-medium rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Daily">Daily</option>
              <option value="Twice a day">Twice a day</option>
              <option value="Weekly">Weekly</option>
              <option value="As needed">As needed</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white rounded-xl px-5 py-3 flex items-center justify-center hover:bg-indigo-700 transition transform hover:-translate-y-0.5 shadow-sm font-bold gap-2">
            <Plus size={20} /> Add Medication
          </button>
        </form>

        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-6 text-slate-400">Loading...</div>
          ) : meds.length === 0 ? (
             <div className="text-center py-8 text-slate-400 text-sm font-medium border border-dashed border-slate-200 rounded-2xl">No medications added.</div>
          ) : (
            meds.map(med => (
              <div key={med.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border transition-all group cursor-pointer hover:shadow-sm gap-4"
                   onClick={() => onToggleTaken(med.id, med.isTaken)}
                   style={{
                     borderColor: med.isTaken ? '#dcfce7' : '#f1f5f9',
                     backgroundColor: med.isTaken ? '#fbfefc' : '#ffffff'
                   }}>
                <div className="flex items-start sm:items-center gap-4">
                   <div className={`mt-1 sm:mt-0 w-8 h-8 shrink-0 rounded-full border-2 flex items-center justify-center transition-all ${med.isTaken ? 'bg-green-500 border-green-500 scale-110 shadow-sm' : 'border-slate-300'}`}>
                     {med.isTaken && <Check size={18} className="text-white" />}
                   </div>
                   <div>
                     <span className={`font-bold text-lg block ${med.isTaken ? 'text-green-800 line-through opacity-70' : 'text-slate-800'}`}>
                       {med.name}
                     </span>
                     <span className={`text-sm block font-medium ${med.isTaken ? 'text-green-600 opacity-60' : 'text-slate-500'}`}>
                       {med.dosage} • {med.frequency}
                     </span>
                   </div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); onDelete(med.id); }}
                  className="text-slate-400 hover:text-red-500 p-2.5 rounded-xl hover:bg-red-50 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-all self-end sm:self-auto"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>
    </div>
  );
});

export default MedicationTracker;
