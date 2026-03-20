import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { signInWithGoogle, db } from '../firebase';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { ArrowRight } from 'lucide-react';

export default function Landing() {
  const { user } = useAuth();
  const { settings } = useSiteSettings();
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState<any[]>([]);

  useEffect(() => {
    const fetchPortfolio = async () => {
      const q = query(collection(db, 'portfolio'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      setPortfolio(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchPortfolio();
  }, []);

  const handleGetStarted = async () => {
    if (user) navigate('/dashboard');
    else {
      await signInWithGoogle();
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="px-6 py-24 md:py-32 max-w-7xl mx-auto w-full border-b border-black/10">
        <div className="max-w-4xl">
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-light tracking-tighter leading-[0.9] mb-8">
            Digital <br />
            <span className="font-serif italic">Craftsmanship.</span>
          </h1>
          <p className="text-xl md:text-2xl text-black/60 max-w-2xl font-light leading-relaxed mb-12">
            We design and build minimal, high-performance web applications. Stripped of the unnecessary, focused on the essential.
          </p>
          <div className="flex items-center gap-6">
            <button 
              onClick={handleGetStarted}
              className="flex items-center gap-3 px-8 py-4 bg-black text-white rounded-full hover:bg-black/80 transition-colors text-sm font-mono uppercase tracking-widest"
            >
              Start Project <ArrowRight size={16} />
            </button>
            <div className="flex flex-col">
              <span className="text-sm font-mono uppercase tracking-widest">From $150</span>
              <span className="text-xs text-black/40 font-mono">Custom Quotes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      {portfolio.length > 0 && (
        <section className="border-b border-black/10">
          <div className="max-w-7xl mx-auto px-6 py-12 flex justify-between items-end border-b border-black/10">
            <h2 className="text-4xl font-serif italic">Selected Works</h2>
            <span className="text-xs font-mono uppercase tracking-widest text-black/40">[{portfolio.length}]</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2">
            {portfolio.map((item, i) => (
              <div key={item.id} className={`group border-black/10 p-6 md:p-12 flex flex-col gap-6 ${i % 2 === 0 ? 'md:border-r' : ''} ${i < portfolio.length - 2 ? 'border-b' : (i === portfolio.length - 2 && portfolio.length % 2 === 0 ? 'border-b md:border-b-0' : '')} ${i === portfolio.length - 1 && portfolio.length % 2 !== 0 ? 'border-b md:border-b-0 md:col-span-2' : ''}`}>
                <div className="aspect-[4/3] w-full bg-black/5 overflow-hidden rounded-sm">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-black/20 font-mono text-sm">No Image</div>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-medium tracking-tight">{item.title}</h3>
                    <span className="font-mono text-sm">${item.price}</span>
                  </div>
                  <p className="text-black/60 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Services / Pricing */}
      <section className="max-w-7xl mx-auto w-full px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          <div>
            <h2 className="text-4xl font-serif italic mb-6">Services</h2>
            <p className="text-black/60 leading-relaxed font-light">
              We specialize in React, Tailwind CSS, and modern web standards. Every line of code is intentional. Every pixel is accounted for.
            </p>
          </div>
          <div className="flex flex-col border-t border-black/10">
            <div className="flex justify-between items-center py-6 border-b border-black/10">
              <span className="text-lg tracking-tight">Landing Page</span>
              <span className="font-mono">~$150</span>
            </div>
            <div className="flex justify-between items-center py-6 border-b border-black/10">
              <span className="text-lg tracking-tight">Multi-page Site</span>
              <span className="font-mono">~$350</span>
            </div>
            <div className="flex justify-between items-center py-6 border-b border-black/10">
              <span className="text-lg tracking-tight">Web Application</span>
              <span className="font-mono">Custom</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
