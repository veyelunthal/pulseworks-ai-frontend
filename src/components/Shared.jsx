import React from 'react';
import { LoaderCircle, Plus } from 'lucide-react';
export function Banner() { return <div className="system-banner">PulseWorks AI <span>| development</span></div>; }
export function Spinner() { return <div className="loading"><LoaderCircle className="spin" size={22}/> Loading workspace…</div>; }
export function Status({ value }) { return <span className={`badge status-${value.toLowerCase().replace(' ', '-')}`}>{value}</span>; }
export function Priority({ value }) { return <span className={`priority priority-${value.toLowerCase()}`}><i/> {value}</span>; }
export function Empty({ title, detail, action }) { return <div className="empty"><div className="empty-icon">✦</div><h3>{title}</h3><p>{detail}</p>{action}</div>; }
export function PageHeader({ eyebrow, title, detail, action }) { return <div className="page-header"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{detail && <p>{detail}</p>}</div>{action}</div>; }
export function NewButton({ onClick }) { return <button className="btn btn-primary" onClick={onClick}><Plus size={17}/> New Task</button>; }
