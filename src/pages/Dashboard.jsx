import React, { useCallback } from 'react';
import HealthLogs from '../components/HealthLogs';
import MedicationTracker from '../components/MedicationTracker';
import DocumentVault from '../components/DocumentVault';
import { useCollection, useFirestore } from '../hooks/useFirestore';

export default function Dashboard() {
  // Lifting state up for MedicationTracker
  const { data: meds, loading: medsLoading } = useCollection('medications', 'timestamp', 'asc');
  const { addDocument, updateDocument, deleteDocument } = useFirestore('medications');

  const takenCount = meds.filter(m => m.isTaken).length;
  const totalMeds = meds.length;
  const progress = totalMeds === 0 ? 0 : Math.round((takenCount / totalMeds) * 100);
  const completionText = totalMeds === 0 ? "No meds" : `${takenCount}/${totalMeds} taken`;

  const addMed = useCallback(async (medData) => {
    await addDocument(medData);
  }, [addDocument]);

  const toggleTaken = useCallback(async (id, currentStatus) => {
    await updateDocument(id, { isTaken: !currentStatus });
  }, [updateDocument]);

  const deleteMed = useCallback(async (id) => {
    await deleteDocument(id);
  }, [deleteDocument]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          <HealthLogs />
        </div>
        <div className="space-y-8">
          <MedicationTracker 
            meds={meds}
            loading={medsLoading}
            progressPercentage={progress}
            completionText={completionText}
            onAddMed={addMed}
            onToggleTaken={toggleTaken}
            onDelete={deleteMed}
          />
          <DocumentVault />
        </div>
      </div>
    </div>
  );
}
