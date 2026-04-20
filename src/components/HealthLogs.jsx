import React, { useState, useMemo, useRef } from 'react';
import { Activity, Plus, Trash2, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCollection, useFirestore } from '../hooks/useFirestore';

export default function HealthLogs() {
  const { currentUser } = useAuth();
  
  const { data: logs, loading } = useCollection('health_logs', 'timestamp', 'desc');
  const { addDocument, deleteDocument } = useFirestore('health_logs');

  const [type, setType] = useState('Blood Pressure');
  const [value, setValue] = useState('');
  const [notes, setNotes] = useState('');
  const [filter, setFilter] = useState('All');

  const valueInputRef = useRef(null);

  const handleAddLog = async (e) => {
    e.preventDefault();
    if (!value) return;
    
    try {
      await addDocument({
        type,
        value,
        notes,
        userId: currentUser?.uid || 'Unknown'
      });
      setValue('');
      setNotes('');
      
      // Auto focus the input using useRef
      if (valueInputRef.current) {
         valueInputRef.current.focus();
      }
    } catch (e) {
      // Handled in hook
    }
  };

  const handleDelete = async (id) => {
    await deleteDocument(id);
  };

  const filteredLogs = useMemo(() => {
    if (filter === 'All') return logs;
    return logs.filter(log => log.type === filter);
  }, [logs, filter]);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
            <Heart size={24} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Health Logs</h2>
        </div>
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          className="bg-slate-50 border border-slate-200 text-slate-700 font-medium text-sm rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent block px-4 py-2 outline-none"
        >
          <option value="All">All Metrics</option>
          <option value="Blood Pressure">Blood Pressure</option>
          <option value="Blood Sugar">Blood Sugar</option>
          <option value="Heart Rate">Heart Rate</option>
          <option value="Temperature">Temperature</option>
        </select>
      </div>

      <form onSubmit={handleAddLog} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 bg-slate-50 p-4 md:p-6 rounded-2xl border border-slate-100">
        <select 
          value={type} 
          onChange={(e) => setType(e.target.value)}
          className="bg-white border border-slate-200 text-slate-700 font-medium rounded-xl px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="Blood Pressure">Blood Pressure</option>
          <option value="Blood Sugar">Blood Sugar</option>
          <option value="Heart Rate">Heart Rate</option>
          <option value="Temperature">Temperature</option>
        </select>
        
        <input 
          ref={valueInputRef}
          type="text" 
          placeholder="Value (e.g. 120/80)" 
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="bg-white border border-slate-200 text-slate-700 font-medium rounded-xl px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        
        <input 
          type="text" 
          placeholder="Optional notes" 
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="bg-white border border-slate-200 text-slate-700 font-medium rounded-xl px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button type="submit" className="bg-blue-600 text-white rounded-xl px-4 py-3 flex items-center justify-center gap-2 font-bold hover:bg-blue-700 transform hover:-translate-y-0.5 transition-all shadow-sm">
          <Plus size={20} /> Add Log
        </button>
      </form>

      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-8 text-slate-400">Loading logs...</div>
        ) : filteredLogs.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <Activity className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">No health logs recorded yet.</p>
          </div>
        ) : (
          filteredLogs.map(log => (
            <div key={log.id} className="flex flex-col md:flex-row md:items-center justify-between p-5 bg-white border border-slate-100 rounded-2xl hover:shadow-md transition-shadow group gap-4">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-bold text-xl uppercase">
                  {log.type.split(' ').map(w => w[0]).join('')}
                </div>
                <div>
                  <div className="font-extrabold text-slate-800 text-xl flex items-center gap-2">
                    {log.value} <span className="text-sm font-semibold text-slate-400 uppercase tracking-widest">{log.type}</span>
                  </div>
                  <div className="text-sm text-slate-500 mt-1 font-medium">
                    {log.timestamp?.toDate ? new Date(log.timestamp.toDate()).toLocaleDateString() : 'Just now'}
                    {log.notes && <span className="text-slate-400 ml-1">• {log.notes}</span>}
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => handleDelete(log.id)}
                className="text-slate-400 hover:text-red-500 p-3 rounded-xl hover:bg-red-50 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all self-end md:self-auto"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
