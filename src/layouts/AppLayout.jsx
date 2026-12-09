import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Activity, CheckSquare, Settings, Shield, Search, LogOut, Sparkles } from 'lucide-react';
import { Banner } from '../components/Shared';
import { useAuth } from '../context/AuthContext';
export default function AppLayout() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const signOut = async () => { await logout(); navigate('/login'); };
  return <div className="app-shell"><Banner/><header className="topbar"><div className="brand"><div className="brand-icon"><Sparkles size={19}/></div><span>pulseworks<span className="brand-ai">.ai</span></span></div><div className="global-search"><Search size={17}/><input placeholder="Search your workspace" onKeyDown={e => { if(e.key==='Enter') navigate('/tasks'); }}/></div><div className="profile"><div className="avatar">{user?.name?.slice(0,1).toUpperCase()}</div><div className="profile-meta"><b>{user?.name}</b><small>{user?.role}</small></div><button className="icon-button" title="Log out" onClick={signOut}><LogOut size={18}/></button></div></header>
      <div className="workspace"><aside className="sidebar"><div className="nav-label">WORKSPACE</div><NavLink to="/tasks"><CheckSquare size={18}/> Tasks</NavLink><NavLink to="/analytics"><Activity size={18}/> Analytics</NavLink><div className="nav-label nav-label-spaced">PREFERENCES</div><NavLink to="/settings"><Settings size={18}/> Settings</NavLink>{user?.role==='admin' && <><div className="nav-label nav-label-spaced">MANAGEMENT</div><NavLink to="/admin"><Shield size={18}/> Admin</NavLink></>}<div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-spark">✦</div><b>Make work flow.</b><p>Keep every task moving with clarity.</p></div><small>PulseWorks AI · v1.0</small></div></aside><main className="main-content"><Outlet/></main></div></div>;
}
