import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

export function useSiteSettings() {
  const [settings, setSettings] = useState({ siteName: 'FrontendForge', logoUrl: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'settings', 'general'), (docSnap) => {
      if (docSnap.exists()) {
        setSettings({ 
          siteName: docSnap.data().siteName || 'FrontendForge', 
          logoUrl: docSnap.data().logoUrl || '' 
        });
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return { settings, loading };
}
