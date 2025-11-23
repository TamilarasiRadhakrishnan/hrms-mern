import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Employees from './pages/Employees';
import Teams from './pages/Teams';

export default function App(){
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <nav className="bg-white shadow p-4">
          <div className="container mx-auto">
            <Link to="/" className="font-bold mr-4">HRMS</Link>
            <Link to="/employees" className="mr-2">Employees</Link>
            <Link to="/teams" className="mr-2">Teams</Link>
            <Link to="/login" className="float-right">Login</Link>
          </div>
        </nav>
        <div className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<div>Welcome to HRMS</div>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/teams" element={<Teams />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
EOF
