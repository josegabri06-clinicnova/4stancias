
import { useEffect, useState } from 'react';
import { supabase } from '../../../utils/supabase';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pendingReviews, setPendingReviews] = useState(0);

  useEffect(() => {
    checkAuth();
    loadPendingReviews();
    
    const handleNavigation = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleNavigation);
    return () => window.removeEventListener('popstate', handleNavigation);
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      window.REACT_APP_NAVIGATE('/admin/login');
    }
  };

  const loadPendingReviews = async () => {
    const { data, error } = await supabase
      .from('resenas')
      .select('id', { count: 'exact', head: true })
      .is('aprobada', null);

    if (!error && data !== null) {
      setPendingReviews(data.length || 0);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.REACT_APP_NAVIGATE('/admin/login');
  };

  const navItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: 'ri-dashboard-line' },
    { path: '/admin/alojamientos', label: 'Alojamientos', icon: 'ri-home-line' },
    { path: '/admin/inquilinos', label: 'Inquilinos', icon: 'ri-user-line' },
    { path: '/admin/pagos', label: 'Pagos', icon: 'ri-money-euro-circle-line' },
    { path: '/admin/calendario', label: 'Calendario', icon: 'ri-calendar-line' },
    { path: '/admin/resenas', label: 'Reseñas', icon: 'ri-star-line', badge: pendingReviews },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF8]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <nav className="bg-gradient-to-r from-[#2C2C2C] to-[#3a3a3a] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center gap-3">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    window.REACT_APP_NAVIGATE('/');
                  }}
                  className="group flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all duration-300 cursor-pointer hover:scale-110 hover:shadow-lg hover:shadow-white/10"
                  title="Volver a la web"
                >
                  <i className="ri-arrow-left-line text-lg group-hover:-translate-x-0.5 transition-transform duration-300"></i>
                </a>
                <div className="flex items-center gap-1.5">
                  <div className="bg-gradient-to-br from-[#D4735E] to-[#c45d48] px-2.5 py-1.5 flex items-center justify-center rounded-lg shadow-md shadow-[#D4735E]/30">
                    <span className="text-white font-bold text-lg">4</span>
                  </div>
                  <span className="text-white font-bold text-sm tracking-wide">STANCIAS</span>
                  <span className="text-white/40 text-xs ml-2 hidden sm:inline font-medium">Admin</span>
                </div>
              </div>
              
              <div className="hidden md:flex space-x-2">
                {navItems.map((item) => (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      window.REACT_APP_NAVIGATE(item.path);
                      setCurrentPath(item.path);
                    }}
                    className={`group relative px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-500 whitespace-nowrap cursor-pointer ${
                      currentPath === item.path
                        ? 'bg-gradient-to-br from-[#D4735E] to-[#e88a77] text-white shadow-[0_8px_20px_-4px_rgba(212,115,94,0.5),0_4px_8px_-2px_rgba(212,115,94,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)] translate-y-[-2px]'
                        : 'bg-white/10 text-white/80 shadow-[0_4px_12px_-2px_rgba(0,0,0,0.2),0_2px_4px_-1px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.1)] hover:bg-white/20 hover:text-white hover:translate-y-[-3px] hover:shadow-[0_8px_20px_-4px_rgba(255,255,255,0.15),0_4px_8px_-2px_rgba(255,255,255,0.1),inset_0_1px_1px_rgba(255,255,255,0.2)]'
                    }`}
                    style={{
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <span className="relative z-10 flex items-center">
                      <i className={`${item.icon} mr-2 transition-all duration-300 ${currentPath === item.path ? 'scale-110 drop-shadow-sm' : 'group-hover:scale-110'}`}></i>
                      {item.label}
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="ml-2 px-1.5 py-0.5 text-xs font-bold bg-red-500 text-white rounded-full min-w-[20px] text-center">
                          {item.badge}
                        </span>
                      )}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleLogout}
                className="group hidden md:flex items-center space-x-2 px-4 py-2.5 text-sm font-medium text-white/80 transition-all duration-500 whitespace-nowrap cursor-pointer rounded-full bg-white/10 shadow-[0_4px_12px_-2px_rgba(0,0,0,0.2),0_2px_4px_-1px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.1)] hover:bg-red-500/30 hover:text-white hover:translate-y-[-3px] hover:shadow-[0_8px_20px_-4px_rgba(239,68,68,0.3),0_4px_8px_-2px_rgba(239,68,68,0.2),inset_0_1px_1px_rgba(255,255,255,0.2)]"
                style={{
                  backdropFilter: 'blur(8px)',
                }}
              >
                <i className="ri-logout-box-line transition-transform duration-300 group-hover:translate-x-0.5"></i>
                <span>Cerrar sesión</span>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-white cursor-pointer p-2.5 rounded-full bg-white/10 shadow-[0_4px_12px_-2px_rgba(0,0,0,0.2),0_2px_4px_-1px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.1)] hover:bg-white/20 transition-all duration-500 hover:translate-y-[-2px] hover:shadow-[0_8px_16px_-4px_rgba(255,255,255,0.15)]"
              >
                <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl transition-transform duration-300 ${mobileMenuOpen ? 'rotate-90' : ''}`}></i>
              </button>
            </div>
          </div>
        </div>

        <div className={`md:hidden bg-[#2C2C2C]/95 backdrop-blur-sm border-t border-white/10 overflow-hidden transition-all duration-300 ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col space-y-2 px-4 py-4">
            {navItems.map((item, index) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  window.REACT_APP_NAVIGATE(item.path);
                  setCurrentPath(item.path);
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-3 rounded-full text-sm font-medium transition-all duration-500 whitespace-nowrap cursor-pointer ${
                  currentPath === item.path
                    ? 'bg-gradient-to-br from-[#D4735E] to-[#e88a77] text-white shadow-[0_6px_16px_-3px_rgba(212,115,94,0.5),inset_0_1px_1px_rgba(255,255,255,0.3)]'
                    : 'bg-white/10 text-white/80 shadow-[0_4px_12px_-2px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.1)] hover:bg-white/20 hover:text-white hover:translate-x-1'
                }`}
                style={{ 
                  transitionDelay: mobileMenuOpen ? `${index * 50}ms` : '0ms',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <span className="flex items-center">
                  <i className={`${item.icon} mr-3`}></i>
                  {item.label}
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-auto px-1.5 py-0.5 text-xs font-bold bg-red-500 text-white rounded-full min-w-[20px] text-center">
                      {item.badge}
                    </span>
                  )}
                </span>
              </a>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 px-4 py-3 text-sm font-medium text-white/80 transition-all duration-500 whitespace-nowrap cursor-pointer text-left rounded-full bg-white/10 shadow-[0_4px_12px_-2px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.1)] hover:bg-red-500/30 hover:text-white hover:translate-x-1"
              style={{ 
                transitionDelay: mobileMenuOpen ? `${navItems.length * 50}ms` : '0ms',
                backdropFilter: 'blur(8px)',
              }}
            >
              <i className="ri-logout-box-line"></i>
              <span>Cerrar sesión</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}