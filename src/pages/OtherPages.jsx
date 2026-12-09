import React, { useEffect, useState } from 'react';
import { PageHeader, Empty, Spinner } from '../components/Shared';
import api, { messageOf } from '../services/api';
import { useAuth } from '../context/AuthContext';
export function Analytics(){
 const [tasks,setTasks]=useState([]),[loading,setLoading]=useState(true);
 useEffect(()=>{api.get('/tasks').then(r=>setTasks(r.data.tasks)).finally(()=>setLoading(false))},[]);
 const done=tasks.filter(t=>t.status==='Done').length, doing=tasks.filter(t=>t.status==='Doing').length, todo=tasks.filter(t=>t.status==='To do').length;
 return <><PageHeader eyebrow="WORKSPACE INSIGHTS" title="Analytics" detail="A simple snapshot of your task progress."/>{loading?<Spinner/>:<><div className="stat-strip analytics-stats"><div><span>Total tasks</span><b>{tasks.length}</b></div><div><span>Completed</span><b>{done}</b></div><div><span>In progress</span><b>{doing}</b></div><div><span>To do</span><b>{todo}</b></div></div><div className="detail-card chart-card"><h2>Task distribution</h2>{tasks.length===0?<Empty title="No data yet" detail="Create tasks to see your workspace progress."/>:<div className="bar-chart">{[['To do',todo],['Doing',doing],['Done',done]].map(([name,n])=><div className="bar-row" key={name}><span>{name}</span><div className="bar-track"><div className={`bar-fill bar-${name.toLowerCase().replace(' ','-')}`} style={{width:`${n/tasks.length*100}%`}}/></div><b>{n}</b></div>)}</div>}</div></>}</>;
}
export function Settings(){
 const {user}=useAuth();
 return <><PageHeader eyebrow="PREFERENCES" title="Settings" detail="Your account and workspace information."/><div className="detail-card settings-card"><h2>Profile</h2><div className="settings-profile"><div className="avatar large">{user?.name?.slice(0,1).toUpperCase()}</div><div><b>{user?.name}</b><p>{user?.email}</p></div></div><div className="settings-line"><span>Account role</span><b className="role-pill">{user?.role}</b></div><div className="settings-line"><span>Workspace</span><b>PulseWorks AI</b></div><div className="settings-line"><span>Authentication</span><b>JWT bearer session</b></div></div></>;
}
export function Admin(){
 const [users,setUsers]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState('');
 useEffect(()=>{api.get('/admin/users').then(r=>setUsers(r.data.users)).catch(e=>setError(messageOf(e))).finally(()=>setLoading(false))},[]);
 return <><PageHeader eyebrow="MANAGEMENT" title="Admin" detail="Registered workspace accounts and access roles."/><div className="detail-card admin-card"><div className="detail-card-head"><h2>Workspace users</h2><span className="count-pill">{users.length} users</span></div>{error&&<div className="error-banner">{error}</div>}{loading?<Spinner/>:users.length===0?<Empty title="No users found" detail="New accounts will appear here."/>:<div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead><tbody>{users.map(u=><tr key={u._id}><td>{u.name}</td><td>{u.email}</td><td><span className="role-pill">{u.role}</span></td><td>{new Date(u.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>}</div></>;
}
