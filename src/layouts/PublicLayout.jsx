import React from 'react';
import { Outlet } from 'react-router-dom';
import { Banner } from '../components/Shared';
export default function PublicLayout() { return <div className="public-layout"><Banner/><main className="auth-stage"><Outlet/></main></div>; }
