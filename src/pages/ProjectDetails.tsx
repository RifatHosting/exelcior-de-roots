import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { db } from '../firebase';
import { doc, getDoc, collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { Send, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';

export default function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  
  const [project, setProject] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id || !user) return;
    const fetchProject = async () => {
      const docRef = doc(db, 'projects', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (!isAdmin && data.clientId !== user.uid) {
          navigate('/dashboard');
          return;
        }
        setProject({ id: docSnap.id, ...data });
      } else {
        navigate('/dashboard');
      }
    };
    fetchProject();

    const q = query(collection(db, `projects/${id}/messages`), orderBy('createdAt', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMessages(msgs);
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    });
    return () => unsubscribe();
  }, [id, user, isAdmin, navigate]);

  if (loading || !project) return <div className="p-12 font-mono text-sm uppercase tracking-widest">Loading...</div>;

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !id || !user) return;
    try {
      await addDoc(collection(db, `projects/${id}/messages`), {
        senderId: user.uid,
        text: newMessage,
        createdAt: serverTimestamp(),
      });
      setNewMessage('');
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12 h-[calc(100vh-8rem)] w-full">
      {/* Sidebar */}
      <div className="w-full lg:w-1/3 flex flex-col gap-8 h-fit">
        <button onClick={() => navigate(isAdmin ? '/admin' : '/dashboard')} className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-black/50 hover:text-black w-fit">
          <ArrowLeft size={14} /> Back
        </button>
        
        <div className="flex flex-col gap-4 border-b border-black/10 pb-8">
          <h1 className="text-4xl font-serif italic leading-tight">{project.title}</h1>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 border border-black/20 rounded-full text-xs font-mono uppercase tracking-widest">{project.status}</span>
            <span className="font-mono">${project.budget}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-black/40">Client</span>
          <span className="text-sm font-mono">{project.clientEmail}</span>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-black/40">Description</span>
          <p className="text-sm text-black/70 leading-relaxed whitespace-pre-wrap">{project.description}</p>
        </div>
      </div>

      {/* Chat */}
      <div className="flex-1 flex flex-col border border-black/10 bg-black/[0.02] h-full">
        <div className="p-6 border-b border-black/10 bg-white">
          <h2 className="font-serif italic text-xl">Discussion</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {messages.length === 0 ? (
            <div className="m-auto text-black/30 font-mono text-xs uppercase tracking-widest">No messages yet</div>
          ) : (
            messages.map((msg, index) => {
              const isMe = msg.senderId === user?.uid;
              const isAdminMsg = isAdmin ? isMe : msg.senderId !== user?.uid;
              return (
                <div key={msg.id || index} className={`flex flex-col max-w-[80%] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-black/40">
                      {isMe ? 'You' : (isAdminMsg ? 'Admin' : 'Client')}
                    </span>
                    {msg.createdAt && msg.createdAt.toDate && (
                      <span className="text-[10px] font-mono text-black/30">
                        {format(msg.createdAt.toDate(), 'h:mm a')}
                      </span>
                    )}
                  </div>
                  <div className={`px-5 py-3 text-sm leading-relaxed ${isMe ? 'bg-black text-white rounded-l-2xl rounded-tr-2xl' : 'bg-white border border-black/10 text-black rounded-r-2xl rounded-tl-2xl'}`}>
                    {msg.text}
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className="p-4 border-t border-black/10 bg-white flex gap-4">
          <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Type a message..." className="flex-1 bg-transparent border-b border-black/20 px-2 py-2 text-sm focus:outline-none focus:border-black transition-colors" />
          <button type="submit" disabled={!newMessage.trim()} className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-black/80 disabled:opacity-50 transition-colors">
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
