import React, { useState, useEffect } from 'react';
import { db, storage } from '../services/firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from "firebase/storage";
import { FolderHeart, Upload, Trash2, FileText, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useFirestore } from '../hooks/useFirestore';
import toast from 'react-hot-toast';

export default function DocumentVault() {
  const [docs, setDocs] = useState([]);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [uploading, setUploading] = useState(false);
  
  const { addDocument, deleteDocument } = useFirestore('documents');
  const { currentUser } = useAuth();

  useEffect(() => {
    const q = query(collection(db, 'documents'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setDocs(docsData);
    });
    return () => unsubscribe();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !title) return;
    
    setUploading(true);
    const toastId = toast.loading('Uploading file to Vault...');
    
    try {
      // Setup Storage logic
      const filename = `${Date.now()}_${file.name}`;
      const storageRef = ref(storage, `documents/${filename}`);
      
      const uploadTask = await uploadBytesResumable(storageRef, file);
      const downloadURL = await getDownloadURL(uploadTask.ref);
      
      // Save metadata to Firestore
      await addDocument({
        title,
        url: downloadURL,
        filename,
        uploader: currentUser?.email || 'Unknown'
      });
      
      setFile(null);
      setTitle('');
      document.getElementById('file-upload').value = '';
      
      toast.success('File secured in vault.', { id: toastId });
    } catch (error) {
      console.error("Error uploading file:", error);
      toast.error("Failed to upload. Ensure Firebase Storage billing/permissions are met.", { id: toastId });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id, filename) => {
    try {
      const fileRef = ref(storage, `documents/${filename}`);
      await deleteObject(fileRef);
    } catch (e) {
      console.warn("Storage deletion error", e);
    }
    
    await deleteDocument(id);
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 md:p-8">
      <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
            <FolderHeart size={24} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Document Vault</h2>
      </div>

      <form onSubmit={handleUpload} className="mb-8 space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-100">
         <input 
            type="text" 
            placeholder="Document title (e.g. Prescriptions)" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-white border border-slate-200 text-slate-800 font-medium rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <input 
              id="file-upload"
              type="file" 
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full sm:flex-1 text-sm text-slate-600 file:mr-4 file:py-2.5 file:px-5 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 file:transition-colors cursor-pointer"
              required
            />
            <button 
              type="submit" 
              disabled={uploading || !file || !title}
              className="w-full sm:w-auto bg-slate-800 text-white rounded-xl px-6 py-3 flex items-center justify-center gap-2 font-bold hover:bg-slate-900 transition disabled:opacity-50"
            >
              {uploading ? <Loader2 size={20} className="animate-spin" /> : <Upload size={20} />}
              {uploading ? 'Encrypting...' : 'Secure File'}
            </button>
          </div>
      </form>

      <div className="space-y-3">
          {docs.length === 0 ? (
             <div className="text-center py-8 text-slate-400 text-sm font-medium border border-dashed border-slate-200 rounded-2xl">No physical documents uploaded.</div>
          ) : (
            docs.map(docData => (
              <div key={docData.id} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all bg-white group">
                <div className="flex items-center gap-4 overflow-hidden">
                   <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-500 shrink-0 border border-slate-100">
                     <FileText size={20} />
                   </div>
                   <div className="truncate pr-4">
                     <a href={docData.url} target="_blank" rel="noopener noreferrer" className="font-bold text-[15px] text-slate-800 hover:text-blue-600 block truncate transition-colors">
                       {docData.title}
                     </a>
                     <span className="text-xs font-semibold text-slate-400 block truncate mt-0.5">Added by {docData.uploader?.split('@')[0]}</span>
                   </div>
                </div>
                <button 
                  onClick={() => handleDelete(docData.id, docData.filename)}
                  className="text-slate-400 hover:text-red-500 p-2.5 rounded-xl hover:bg-red-50 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all shrink-0"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
    </div>
  );
}
