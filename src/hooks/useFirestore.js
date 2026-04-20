import { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, query, onSnapshot, orderBy, serverTimestamp } from 'firebase/firestore';
import toast from 'react-hot-toast';

export function useCollection(collectionName, orderField = 'timestamp', orderDirection = 'desc') {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, collectionName), orderBy(orderField, orderDirection));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setData(docsData);
      setLoading(false);
    }, (error) => {
      console.error(error);
      toast.error(`Error fetching ${collectionName}`);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [collectionName, orderField, orderDirection]);

  return { data, loading };
}

export function useFirestore(collectionName) {
  const addDocument = async (data) => {
    const toastId = toast.loading('Saving...');
    try {
      const docRef = await addDoc(collection(db, collectionName), {
        ...data,
        timestamp: serverTimestamp()
      });
      toast.success('Successfully added!', { id: toastId });
      return docRef;
    } catch (error) {
      console.error(error);
      toast.error('Failed to add document.', { id: toastId });
      throw error;
    }
  };

  const updateDocument = async (id, data) => {
    try {
      const docRef = doc(db, collectionName, id);
      await updateDoc(docRef, data);
      // Not showing toast for updates to avoid spammy notifications when toggling medications
    } catch (error) {
      console.error(error);
      toast.error('Failed to update document.');
      throw error;
    }
  };

  const deleteDocument = async (id) => {
    const toastId = toast.loading('Deleting...');
    try {
      const docRef = doc(db, collectionName, id);
      await deleteDoc(docRef);
      toast.success('Successfully deleted!', { id: toastId });
    } catch (error) {
      console.error(error);
      toast.error('Failed to delete document.', { id: toastId });
      throw error;
    }
  };

  return { addDocument, updateDocument, deleteDocument };
}
