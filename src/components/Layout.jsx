import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../services/firebase';
import { signOut } from 'firebase/auth';
import { LayoutDashboard, LogOut, HeartPulse, User, BarChart3 } from 'lucide-react';

export default function Layout() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const NavLink = ({ to, icon, label }) => {
    const isActive = location.pathname === to;
    return (
      <Link 
        to={to} 
        className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold transition-all mt-1 ${
          isActive 
            ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
            : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
        }`}
      >
        {icon}
        {label}
      </Link>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col py-6 px-4">
        <div className="flex items-center gap-3 mb-10 px-4">
          <div className="bg-blue-50 p-2 rounded-xl text-blue-600 border border-blue-100">
            <HeartPulse className="w-8 h-8" />
          </div>
          <span className="text-2xl font-extrabold text-slate-800 tracking-tight">KinKeep</span>
        </div>
        
        <nav className="flex-1 w-full space-y-1 px-1">
          <NavLink to="/dashboard" icon={<LayoutDashboard size={20} />} label="Overview" />
          <NavLink to="/dashboard/analytics" icon={<BarChart3 size={20} />} label="Analytics" />
          <NavLink to="/dashboard/profile" icon={<User size={20} />} label="Profile" />
        </nav>

        <div className="w-full mt-auto mb-2 px-2">
          <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl mb-4">
             <div className="text-[11px] font-black uppercase tracking-wider text-slate-400 mb-1">Authenticated As</div>
             <div className="text-sm font-bold text-slate-700 truncate">
               {currentUser?.email}
             </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 text-slate-500 hover:text-white hover:bg-red-500 rounded-xl transition-all shadow-sm font-bold border border-slate-200 hover:border-red-500"
          >
            <LogOut size={18} />
            Log out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-10 py-5 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <h1 className="text-2xl font-black text-slate-800 flex items-center gap-2 tracking-tight">Family Hub</h1>
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md border border-indigo-400">
              {currentUser?.email?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>
        <div className="p-6 md:p-10 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
