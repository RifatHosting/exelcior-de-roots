import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { Plus, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState<any[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newProject, setNewProject] = useState({ title: '', description: '', budget: 150 });

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'projects'), where('clientId', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const projData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as any[];
      projData.sort((a, b) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0));
      setProjects(projData);
    });
    return () => unsubscribe();
  }, [user]);

  if (loading) return <div className="p-12 font-mono text-sm uppercase tracking-widest">Loading...</div>;
  if (!user) return <div className="p-12 font-mono text-sm uppercase tracking-widest">Please sign in</div>;

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title || !newProject.description) return;
    try {
      await addDoc(collection(db, 'projects'), {
        clientId: user.uid,
        clientEmail: user.email,
        title: newProject.title,
        description: newProject.description,
        budget: Number(newProject.budget),
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setIsCreating(false);
      setNewProject({ title: '', description: '', budget: 150 });
    } catch (error) {
      console.error("Error creating project:", error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 w-full">
      <div className="flex justify-between items-end border-b border-black/10 pb-8 mb-12">
        <h1 className="text-5xl font-serif italic">Dashboard</h1>
        <button
          onClick={() => setIsCreating(!isCreating)}
          className="flex items-center gap-2 px-6 py-2 bg-black text-white rounded-full font-mono text-xs uppercase tracking-widest hover:bg-black/80 transition-colors"
        >
          {isCreating ? 'Cancel' : <><Plus size={14} /> New Request</>}
        </button>
      </div>

      {isCreating && (
        <form onSubmit={handleCreateProject} className="mb-12 p-8 border border-black/10 bg-black/5 flex flex-col gap-6">
          <h2 className="font-serif italic text-2xl">Project Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs uppercase tracking-widest text-black/60">Title</label>
              <input type="text" required value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} className="border-b border-black/20 bg-transparent py-2 focus:outline-none focus:border-black" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs uppercase tracking-widest text-black/60">Budget ($)</label>
              <input type="number" min="150" required value={newProject.budget} onChange={e => setNewProject({...newProject, budget: Number(e.target.value)})} className="border-b border-black/20 bg-transparent py-2 focus:outline-none focus:border-black font-mono" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs uppercase tracking-widest text-black/60">Description</label>
            <textarea required value={newProject.description} onChange={e => setNewProject({...newProject, description: e.target.value})} className="border-b border-black/20 bg-transparent py-2 focus:outline-none focus:border-black min-h-[100px] resize-y" />
          </div>

          <button type="submit" className="self-start px-8 py-3 bg-black text-white rounded-full font-mono text-xs uppercase tracking-widest hover:bg-black/80">
            Submit Request
          </button>
        </form>
      )}

      <div className="flex flex-col gap-4">
        {projects.length === 0 && !isCreating ? (
          <div className="p-12 border border-black/10 text-center font-mono text-sm text-black/40 uppercase tracking-widest">No projects yet</div>
        ) : (
          projects.map(project => (
            <div key={project.id} onClick={() => navigate(`/project/${project.id}`)} className="group flex flex-col md:flex-row justify-between items-start md:items-center p-6 border border-black/10 hover:border-black cursor-pointer transition-colors">
              <div className="flex-1 pr-6">
                <div className="flex items-center gap-4 mb-2">
                  <h3 className="text-xl font-medium tracking-tight">{project.title}</h3>
                  <span className="px-2 py-1 border border-black/20 rounded-full text-[10px] font-mono uppercase tracking-widest">{project.status}</span>
                </div>
                <p className="text-sm text-black/60 line-clamp-1">{project.description}</p>
              </div>
              <div className="flex items-center gap-8 mt-4 md:mt-0">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-mono text-black/40 uppercase tracking-widest">Budget</span>
                  <span className="font-mono">${project.budget}</span>
                </div>
                <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                  <ArrowRight size={16} />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
