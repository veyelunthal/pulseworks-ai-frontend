import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { messageOf } from '../services/api';
function AuthCard({ signup = false }) {
  const { user, login, signup: register } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  const [form, setForm] = useState({ name:'', email:'', password:'' }); const [error,setError] = useState(''); const [busy,setBusy] = useState(false);
  if (user) return <Navigate to="/tasks" replace/>;
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); setError(''); setBusy(true); try { if(signup) await register(form); else await login({ email:form.email, password:form.password }); navigate(location.state?.from?.pathname || '/tasks', { replace:true }); } catch(err) { setError(signup ? messageOf(err) : 'Invalid email or password'); } finally { setBusy(false); } };
  return <div className="auth-card"><div className="auth-mark"><Sparkles size={23}/></div><div className="eyebrow centered">YOUR WORKSPACE, IN SYNC</div><h1>{signup ? 'Create your workspace' : 'Welcome back'}</h1><p className="auth-sub">{signup ? 'Set up your account and bring your work together.' : 'Sign in to pick up where your team left off.'}</p>
    {error && <div className="error-banner" role="alert">{error}</div>}
    <form onSubmit={submit} className="form-stack">{signup && <label>Full name<input name="name" value={form.name} onChange={change} required minLength="2" maxLength="80" placeholder="Your name"/></label>}<label>Email address<input type="email" name="email" value={form.email} onChange={change} required placeholder="you@company.com"/></label><label>Password<input type="password" name="password" value={form.password} onChange={change} required minLength={signup ? 8 : 1} placeholder={signup ? 'At least 8 characters' : 'Enter your password'}/></label><button className="btn btn-primary btn-wide" disabled={busy}>{busy ? 'Please wait…' : signup ? 'Create account' : 'Log in'} <ArrowRight size={17}/></button></form>
    <div className="auth-switch">{signup ? 'Already have an account?' : 'New here?'} <Link to={signup ? '/login' : '/signup'}>{signup ? 'Log in' : 'Create a workspace'}</Link></div>
    <div className="auth-foot">Secure access · Built for focused teams</div></div>;
}
export function Login(){ return <AuthCard/>; }
export function Signup(){ return <AuthCard signup/>; }
