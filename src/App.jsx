import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import AppLayout from './layouts/AppLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import { Login, Signup } from './pages/Auth';
import Tasks from './pages/Tasks';
import TaskDetail from './pages/TaskDetail';
import { Admin, Analytics, Settings } from './pages/OtherPages';
export default function App(){
 return <Routes><Route element={<PublicLayout/>}><Route path="/login" element={<Login/>}/><Route path="/signup" element={<Signup/>}/></Route><Route element={<ProtectedRoute/>}><Route element={<AppLayout/>}><Route path="/tasks" element={<Tasks/>}/><Route path="/tasks/:id" element={<TaskDetail/>}/><Route path="/analytics" element={<Analytics/>}/><Route path="/settings" element={<Settings/>}/></Route></Route><Route element={<ProtectedRoute admin/>}><Route element={<AppLayout/>}><Route path="/admin" element={<Admin/>}/></Route></Route><Route path="*" element={<Navigate to="/tasks" replace/>}/></Routes>;
}
