import { Outlet, Link, useLocation } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';

const navItems = [
  { path: '/', label: 'Inicio', icon: '🏠' },
  { path: '/courses', label: 'Cursos', icon: '📚' },
  { path: '/challenges', label: 'Desafíos', icon: '🎮' },
  { path: '/sandbox', label: 'Sandbox', icon: '💻' },
  { path: '/leaderboard', label: 'Ranking', icon: '🏆' },
  { path: '/profile', label: 'Perfil', icon: '👤' },
];

export default function Layout() {
  const location = useLocation();
  const { user, logout } = useUserStore();
  
  return (
    <div className="min-h-screen bg-grid">
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-t-0 border-x-0 rounded-none">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <span className="text-xl">🔮</span>
            </div>
            <span className="text-xl font-bold text-gradient">Academia</span>
          </Link>
          
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === item.path
                    ? 'bg-purple-500/20 text-purple-400'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5">
              <span className="text-lg">{user?.avatar || '👤'}</span>
              <span className="text-sm font-medium">{user?.name || 'Usuario'}</span>
              <span className="badge badge-green">{user?.level || 1}</span>
            </div>
            <button
              onClick={logout}
              className="w-9 h-9 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors flex items-center justify-center"
              title="Cerrar sesión"
            >
              ⏻
            </button>
          </div>
        </div>
      </nav>
      
      <main className="pt-20 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}