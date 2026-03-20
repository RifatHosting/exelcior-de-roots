import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { db } from '../firebase';
import { collection, query, onSnapshot, doc, updateDoc, orderBy, addDoc, serverTimestamp, deleteDoc, setDoc } from 'firebase/firestore';
import { ArrowRight, Image as ImageIcon, Trash2, Plus } from 'lucide-react';

const resizeImage = (file: File): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1200;
        let scaleSize = MAX_WIDTH / img.width;
        if (scaleSize > 1) scaleSize = 1;
        canvas.width = img.width * scaleSize;
        canvas.height = img.height * scaleSize;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
};

export default function AdminDashboard() {
  const { user, isAdmin, loading } = useAuth();
  const { settings } = useSiteSettings();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState<'requests' | 'portfolio' | 'settings'>('requests');
  const [projects, setProjects] = useState<any[]>([]);
  const [portfolio, setPortfolio] = useState<any[]>([]);
  
  // Portfolio Form
  const [isAddingPortfolio, setIsAddingPortfolio] = useState(false);
  const [portForm, setPortForm] = useState({ title: '', description: '', price: '', imageUrl: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Settings Form
  const [siteName, setSiteName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const logoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isAdmin) return;

    // Fetch Projects
    const qProj = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const unsubProj = onSnapshot(qProj, (snapshot) => {
      setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    // Fetch Portfolio
    const qPort = query(collection(db, 'portfolio'), orderBy('createdAt', 'desc'));
    const unsubPort = onSnapshot(qPort, (snapshot) => {
      setPortfolio(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => { unsubProj(); unsubPort(); };
  }, [isAdmin]);

  useEffect(() => {
    if (settings) {
      setSiteName(settings.siteName);
      setLogoUrl(settings.logoUrl);
    }
  }, [settings]);

  if (loading) return <div className="p-12 font-mono text-sm uppercase tracking-widest">Loading...</div>;
  if (!isAdmin) return <div className="p-12 font-mono text-sm uppercase tracking-widest text-red-500">Access Denied</div>;

  const handleStatusChange = async (projectId: string, newStatus: string) => {
    await updateDoc(doc(db, 'projects', projectId), { status: newStatus });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'portfolio' | 'logo') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const base64 = await resizeImage(file);
    if (type === 'portfolio') {
      setPortForm({ ...portForm, imageUrl: base64 });
    } else {
      setLogoUrl(base64);
    }
  };

  const handleSavePortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, 'portfolio'), {
      ...portForm,
      price: Number(portForm.price),
      createdAt: serverTimestamp()
    });
    setIsAddingPortfolio(false);
    setPortForm({ title: '', description: '', price: '', imageUrl: '' });
  };

  const handleDeletePortfolio = async (id: string) => {
    if (confirm('Delete this portfolio item?')) {
      await deleteDoc(doc(db, 'portfolio', id));
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await setDoc(doc(db, 'settings', 'general'), { siteName, logoUrl }, { merge: true });
    alert('Settings saved');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 w-full">
      <h1 className="text-5xl font-serif italic mb-12">Admin</h1>

      <div className="flex gap-8 border-b border-black/10 mb-12">
        {['requests', 'portfolio', 'settings'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`pb-4 font-mono text-sm uppercase tracking-widest transition-colors ${activeTab === tab ? 'border-b-2 border-black text-black' : 'text-black/40 hover:text-black'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'requests' && (
        <div className="flex flex-col gap-4">
          {projects.length === 0 ? (
            <div className="p-12 border border-black/10 text-center font-mono text-sm text-black/40 uppercase tracking-widest">No requests</div>
          ) : (
            projects.map(project => (
              <div key={project.id} className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 border border-black/10 hover:border-black transition-colors">
                <div className="flex-1 cursor-pointer" onClick={() => navigate(`/project/${project.id}`)}>
                  <h3 className="text-xl font-medium tracking-tight mb-1">{project.title}</h3>
                  <p className="text-sm font-mono text-black/50">{project.clientEmail}</p>
                </div>
                <div className="flex items-center gap-6 mt-4 md:mt-0">
                  <select 
                    value={project.status}
                    onChange={(e) => handleStatusChange(project.id, e.target.value)}
                    className="font-mono text-xs uppercase tracking-widest bg-transparent border-b border-black/20 pb-1 focus:outline-none focus:border-black"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <span className="font-mono">${project.budget}</span>
                  <button onClick={() => navigate(`/project/${project.id}`)} className="p-2 hover:bg-black hover:text-white rounded-full transition-colors">
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'portfolio' && (
        <div className="flex flex-col gap-8">
          <div className="flex justify-end">
            <button onClick={() => setIsAddingPortfolio(!isAddingPortfolio)} className="flex items-center gap-2 px-6 py-2 bg-black text-white rounded-full font-mono text-xs uppercase tracking-widest hover:bg-black/80">
              {isAddingPortfolio ? 'Cancel' : <><Plus size={14} /> Add Item</>}
            </button>
          </div>

          {isAddingPortfolio && (
            <form onSubmit={handleSavePortfolio} className="p-8 border border-black/10 flex flex-col gap-6 bg-black/5">
              <h2 className="font-serif italic text-2xl">New Portfolio Item</h2>
              
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs uppercase tracking-widest text-black/60">Image</label>
                <input type="file" accept="image/*" ref={fileInputRef} onChange={(e) => handleImageUpload(e, 'portfolio')} className="hidden" />
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="h-48 border border-dashed border-black/20 flex flex-col items-center justify-center cursor-pointer hover:bg-black/5 transition-colors"
                >
                  {portForm.imageUrl ? (
                    <img src={portForm.imageUrl} alt="Preview" className="h-full object-contain" />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-black/40">
                      <ImageIcon size={24} />
                      <span className="font-mono text-xs uppercase tracking-widest">Click to upload</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-mono text-xs uppercase tracking-widest text-black/60">Title</label>
                  <input type="text" required value={portForm.title} onChange={e => setPortForm({...portForm, title: e.target.value})} className="border-b border-black/20 bg-transparent py-2 focus:outline-none focus:border-black" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-mono text-xs uppercase tracking-widest text-black/60">Price ($)</label>
                  <input type="number" required value={portForm.price} onChange={e => setPortForm({...portForm, price: e.target.value})} className="border-b border-black/20 bg-transparent py-2 focus:outline-none focus:border-black font-mono" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs uppercase tracking-widest text-black/60">Description</label>
                <textarea required value={portForm.description} onChange={e => setPortForm({...portForm, description: e.target.value})} className="border-b border-black/20 bg-transparent py-2 focus:outline-none focus:border-black min-h-[100px] resize-y" />
              </div>

              <button type="submit" className="self-start px-8 py-3 bg-black text-white rounded-full font-mono text-xs uppercase tracking-widest hover:bg-black/80">
                Save Item
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolio.map(item => (
              <div key={item.id} className="border border-black/10 p-6 flex flex-col gap-4">
                <div className="aspect-video bg-black/5 overflow-hidden">
                  {item.imageUrl && <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover grayscale" />}
                </div>
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-medium">{item.title}</h3>
                  <span className="font-mono">${item.price}</span>
                </div>
                <p className="text-sm text-black/60 line-clamp-2">{item.description}</p>
                <button onClick={() => handleDeletePortfolio(item.id)} className="self-start mt-2 text-red-500 hover:text-red-700 flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <form onSubmit={handleSaveSettings} className="max-w-xl flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs uppercase tracking-widest text-black/60">Website Name</label>
            <input type="text" required value={siteName} onChange={e => setSiteName(e.target.value)} className="border-b border-black/20 bg-transparent py-2 text-xl focus:outline-none focus:border-black" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs uppercase tracking-widest text-black/60">Logo</label>
            <input type="file" accept="image/*" ref={logoInputRef} onChange={(e) => handleImageUpload(e, 'logo')} className="hidden" />
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 border border-black/10 flex items-center justify-center bg-black/5">
                {logoUrl ? <img src={logoUrl} alt="Logo" className="max-w-full max-h-full object-contain" /> : <span className="text-xs font-mono text-black/40">No Logo</span>}
              </div>
              <button type="button" onClick={() => logoInputRef.current?.click()} className="px-6 py-2 border border-black rounded-full font-mono text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
                Upload Logo
              </button>
              {logoUrl && (
                <button type="button" onClick={() => setLogoUrl('')} className="text-red-500 font-mono text-xs uppercase tracking-widest hover:underline">
                  Remove
                </button>
              )}
            </div>
          </div>

          <button type="submit" className="self-start px-8 py-3 bg-black text-white rounded-full font-mono text-xs uppercase tracking-widest hover:bg-black/80">
            Save Settings
          </button>
        </form>
      )}
    </div>
  );
}
