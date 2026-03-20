import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useSiteSettings } from '../hooks/useSiteSettings';
import { logOut, signInWithGoogle } from '../firebase';
import { Code2, LogOut } from 'lucide-react';

export default function Layout() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const { settings } = useSiteSettings();
  const navigate = useNavigate();

  const handleLogin = async () => {
    await signInWithGoogle();
  };

  const handleLogout = async () => {
    await logOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-black selection:bg-black selection:text-white">
      <header className="border-b border-black/10 sticky top-0 bg-white/90 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            {settings.logoUrl ? (
              <img src={settings.logoUrl} alt="Logo" className="h-8 w-8 object-contain" />
            ) : (
              <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-full">
                <Code2 size={16} />
              </div>
            )}
            <span className="font-serif italic font-medium tracking-tight text-xl">{settings.siteName}</span>
          </Link>

          <div className="flex items-center gap-6">
            {!authLoading && (
              <>
                {user ? (
                  <div className="flex items-center gap-6">
                    {isAdmin && (
                      <Link to="/admin" className="text-xs font-mono uppercase tracking-widest hover:opacity-50 transition-opacity">
                        Admin
                      </Link>
                    )}
                    <Link to="/dashboard" className="text-xs font-mono uppercase tracking-widest hover:opacity-50 transition-opacity">
                      Dashboard
                    </Link>
                    <div className="flex items-center gap-3 pl-6 border-l border-black/10">
                      <img src={user.photoURL || ''} alt="Avatar" className="w-8 h-8 rounded-full grayscale" />
                      <button onClick={handleLogout} className="text-black hover:opacity-50 transition-opacity" title="Log out">
                        <LogOut size={16} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button onClick={handleLogin} className="px-6 py-2 border border-black rounded-full text-xs font-mono uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
                    Sign In
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full">
        <Outlet />
      </main>
      
      <footer className="border-t border-black/10 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            {settings.logoUrl ? (
              <img src={settings.logoUrl} alt="Logo" className="h-6 w-6 object-contain grayscale opacity-50" />
            ) : (
              <Code2 size={16} className="opacity-50" />
            )}
            <span className="font-serif italic text-black/50">{settings.siteName}</span>
          </div>
          <p className="text-xs font-mono text-black/40 uppercase tracking-widest">© {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
}
